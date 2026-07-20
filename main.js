const date = new Temporal.PlainDate(2009, 12, 13);
const now = Temporal.Now.plainDateISO();
const duration = now.since(date, { largestUnit: "years" });

const formatter = new Intl.DurationFormat("en-US", { style: "long" });
const durationFormatted = formatter.format(duration);

const p = document.createElement("p");
p.innerHTML = durationFormatted;

document.getElementById("duration").appendChild(p);
