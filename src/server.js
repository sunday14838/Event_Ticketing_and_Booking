import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { PORT } from "./config.js";
import { createConnection } from "./db/connection.js";
import { createHttpServer } from "./http/app.js";
import { createSQLiteRepository } from "./repositories/sqlite.js";
import { createEventService } from "./services/eventService.js";
import { createBookingService } from "./services/bookingService.js";
import { createAuthService } from "./services/authService.js";
import { createSeatService } from "./services/seatService.js";
import { createWaitlistService } from "./services/waitlistService.js";
import { createCheckinService } from "./services/checkinService.js";
import { systemClock } from "./lib/clock.js";
import { startMaintenance } from "./jobs/maintenance.js";
import { charge, refund } from "./lib/mockPaymentGateway.js";

function openBrowser(url) {
  let command;
  let args;

  if (process.platform === "win32") {
    command = "cmd.exe";
    args = ["/d", "/s", "/c", `start "" "${url}"`];
  } else if (process.platform === "darwin") {
    command = "open";
    args = [url];
  } else {
    command = "xdg-open";
    args = [url];
  }

  const browser = spawn(command, args, {
    detached: true,
    stdio: "ignore",
    windowsHide: true
  });
  browser.once("error", (error) => {
    console.error(`Could not open browser: ${error.message}`);
  });
  browser.unref();
}

export function startServer(port = PORT) {
  const database = createConnection();
  const repository = createSQLiteRepository(database);
  const seatService = createSeatService(repository, { clock: systemClock });
  const waitlistService = createWaitlistService(repository, seatService, {
    clock: systemClock
  });
  const authService = createAuthService(repository);
  const eventService = createEventService(repository);
  const bookingService = createBookingService(repository, { charge, refund }, {
    clock: systemClock,
    seatService
  });
  const checkinService = createCheckinService(repository, { clock: systemClock });
  const server = createHttpServer({
    authService,
    eventService,
    bookingService,
    waitlistService,
    checkinService
  });

  const maintenanceTimer = startMaintenance({
    repository,
    seatService,
    clock: systemClock
  });
  server.once("close", () => clearInterval(maintenanceTimer));
  server.once("close", () => database.close());
  server.listen(port, "0.0.0.0", () => {
    const address = server.address();
    const listeningPort = typeof address === "object" && address
      ? address.port
      : port;
    const url = `http://localhost:${listeningPort}`;
    console.log(`Event ticketing server listening at ${url}`);

    if (process.env.OPEN_BROWSER?.toLowerCase() !== "false") {
      openBrowser(url);
    }
  });

  return server;
}

const invokedPath = process.argv[1];

if (invokedPath && pathToFileURL(resolve(invokedPath)).href === import.meta.url) {
  startServer();
}
