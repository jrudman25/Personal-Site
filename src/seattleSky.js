/**
 * seattleSky.js
 * Low-precision solar position and sky phase logic for Seattle.
 * @version 2026.12.28
 */
const LATITUDE = 47.61;
const LONGITUDE = -122.33;
const rad = Math.PI / 180;

const positiveModulo = (value, divisor) => ((value % divisor) + divisor) % divisor;

export function getSolarPosition(date) {
    const utc = new Date(date);
    const start = Date.UTC(utc.getUTCFullYear(), 0, 0);
    const dayOfYear = Math.floor((utc.getTime() - start) / 86400000);
    const utcHours = utc.getUTCHours() + utc.getUTCMinutes() / 60 + utc.getUTCSeconds() / 3600;
    const gamma = (2 * Math.PI / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);

    const equationTime = 229.18 * (
        0.000075
        + 0.001868 * Math.cos(gamma)
        - 0.032077 * Math.sin(gamma)
        - 0.014615 * Math.cos(2 * gamma)
        - 0.040849 * Math.sin(2 * gamma)
    );
    const declination = (
        0.006918
        - 0.399912 * Math.cos(gamma)
        + 0.070257 * Math.sin(gamma)
        - 0.006758 * Math.cos(2 * gamma)
        + 0.000907 * Math.sin(2 * gamma)
        - 0.002697 * Math.cos(3 * gamma)
        + 0.00148 * Math.sin(3 * gamma)
    );

    const utcMinutes = utc.getUTCHours() * 60 + utc.getUTCMinutes() + utc.getUTCSeconds() / 60;
    const trueSolarTime = positiveModulo(utcMinutes + equationTime + 4 * LONGITUDE, 1440);
    const hourAngle = trueSolarTime / 4 - 180;
    const latitude = LATITUDE * rad;
    const elevation = Math.asin(
        Math.sin(latitude) * Math.sin(declination)
        + Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle * rad),
    ) / rad;

    return { elevation, isMorning: trueSolarTime < 720 };
}

export function getSkyPhase(date) {
    const { elevation, isMorning } = getSolarPosition(date);
    if (elevation > 6) {
        return 'day';
    }
    if (elevation < -6) {
        return 'night';
    }
    return isMorning ? 'dawn' : 'dusk';
}

export function formatSeattleTime(date) {
    return new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        hour: 'numeric',
        minute: '2-digit',
    }).format(date);
}
