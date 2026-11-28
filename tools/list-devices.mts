#!/usr/bin/env node
/**
 *
 *	@Project: @cldmv/io-kasa-api
 *	@Filename: tools/list-devices.mts
 *	@Date: 2026-05-18T20:01:23-07:00 (1779159683)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-11-28T09:57:26-08:00 (1795888646)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * List Kasa device names (aliases) — one per line, sorted, on stdout.
 *
 * Progress goes to stderr, so stdout stays a clean pipeable name list.
 *
 * Usage:
 *   node --experimental-strip-types tools/list-devices.mts [cidr]
 *
 * Defaults: CIDR from KASA_SWEEP or 10.8.0.0/23.
 */
import { createKasaApi } from "../src/index.mts";

const cidr = process.argv[2] ?? process.env.KASA_SWEEP ?? "10.8.0.0/23";

const api = await createKasaApi({ sweepCidr: cidr });

console.error(`Sweeping ${cidr} ...`);
const devices = await api.devices.list({ timeoutMs: 1000, concurrency: 128 });

const names = devices.map((d) => String(d.sysInfo.alias ?? "(unnamed)")).sort((a, b) => a.localeCompare(b));

for (const name of names) console.log(name);
console.error(`${names.length} device(s).`);
process.exit(0);
