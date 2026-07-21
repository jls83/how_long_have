
// If we had the Temporal API, we could just do this.
function getDuration() {
    const date = new Temporal.PlainDate(2009, 12, 12);
    const now = Temporal.Now.plainDateISO();
    const duration = now.since(date, { largestUnit: "years" });

    const formatter = new Intl.DurationFormat("en-US", { style: "long" });
    return formatter.format(duration);
}

// Instead, we must do this.
function getDurationOldSchool() {
    // Months are zero-indexed.
    const date = new Date(2009, 11, 12);
    const now = new Date();

    let yearDiff = now.getFullYear() - date.getFullYear();
    let monthDiff = now.getMonth() - date.getMonth();
    let dateDiff = now.getDate() - date.getDate();

    if (dateDiff < 0) {
        const daysInMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        dateDiff += daysInMonth;
        monthDiff -= 1;
    }

    if (monthDiff < 0) {
        monthDiff += 12;
        yearDiff -= 1;
    }

    return `${yearDiff} years, ${monthDiff} months, ${dateDiff} days`;
}

const p = document.createElement("p");
p.innerHTML = getDurationOldSchool();
document.getElementById("duration").appendChild(p);
