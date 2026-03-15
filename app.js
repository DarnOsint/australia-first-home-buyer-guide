// === State Data: FHOG, Stamp Duty, Concessions ===
const stateData = {
    NSW: {
        name: "New South Wales",
        fhog: 10000,
        fhogCap: 600000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 800000,
        stampDutyConcessionRange: "$800,001 - $1,000,000",
        calcStampDuty: function (value) {
            if (value <= 17000) return value * 0.0125;
            if (value <= 36000) return 212.5 + (value - 17000) * 0.015;
            if (value <= 97000) return 497.5 + (value - 36000) * 0.0175;
            if (value <= 364000) return 1564 + (value - 97000) * 0.035;
            if (value <= 1214000) return 10909 + (value - 364000) * 0.045;
            if (value <= 3514000) return 49159 + (value - 1214000) * 0.055;
            return 175659 + (value - 3514000) * 0.07;
        },
        firstHomeConcession: function (value, stampDuty) {
            if (value <= 800000) return stampDuty; // full exemption
            if (value <= 1000000) {
                const reduction = stampDuty * (1 - (value - 800000) / 200000);
                return Math.max(0, reduction);
            }
            return 0;
        }
    },
    VIC: {
        name: "Victoria",
        fhog: 10000,
        fhogCap: 750000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 600000,
        stampDutyConcessionRange: "$600,001 - $750,000",
        calcStampDuty: function (value) {
            if (value <= 25000) return value * 0.014;
            if (value <= 130000) return 350 + (value - 25000) * 0.024;
            if (value <= 960000) return 2870 + (value - 130000) * 0.06;
            if (value <= 2000000) return value * 0.055;
            return 110000 + (value - 2000000) * 0.065;
        },
        firstHomeConcession: function (value, stampDuty) {
            if (value <= 600000) return stampDuty; // full exemption
            if (value <= 750000) {
                const reduction = stampDuty * (1 - (value - 600000) / 150000);
                return Math.max(0, reduction);
            }
            return 0;
        }
    },
    QLD: {
        name: "Queensland",
        fhog: 30000,
        fhogCap: 750000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 500000,
        stampDutyConcessionRange: "$500,001 - $550,000",
        calcStampDuty: function (value) {
            if (value <= 5000) return 0;
            if (value <= 75000) return (value - 5000) * 0.015;
            if (value <= 540000) return 1050 + (value - 75000) * 0.035;
            if (value <= 1000000) return 17325 + (value - 540000) * 0.045;
            return 38025 + (value - 1000000) * 0.0575;
        },
        firstHomeConcession: function (value, stampDuty) {
            if (value <= 500000) return stampDuty; // home concession (up to ~$8,750)
            if (value <= 550000) {
                const concessionAmount = 8750;
                const reduction = concessionAmount * (1 - (value - 500000) / 50000);
                return Math.max(0, reduction);
            }
            return 0;
        }
    },
    WA: {
        name: "Western Australia",
        fhog: 10000,
        fhogCap: 750000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 430000,
        stampDutyConcessionRange: "$430,001 - $530,000",
        calcStampDuty: function (value) {
            if (value <= 120000) return value * 0.019;
            if (value <= 150000) return 2280 + (value - 120000) * 0.0285;
            if (value <= 360000) return 3135 + (value - 150000) * 0.038;
            if (value <= 725000) return 11115 + (value - 360000) * 0.0475;
            return 28453 + (value - 725000) * 0.0515;
        },
        firstHomeConcession: function (value, stampDuty) {
            if (value <= 430000) return stampDuty; // full exemption
            if (value <= 530000) {
                const reduction = stampDuty * (1 - (value - 430000) / 100000);
                return Math.max(0, reduction);
            }
            return 0;
        }
    },
    SA: {
        name: "South Australia",
        fhog: 15000,
        fhogCap: 650000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 0,
        stampDutyConcessionRange: "No FHB stamp duty exemption",
        calcStampDuty: function (value) {
            if (value <= 12000) return value * 0.01;
            if (value <= 30000) return 120 + (value - 12000) * 0.02;
            if (value <= 50000) return 480 + (value - 30000) * 0.03;
            if (value <= 100000) return 1080 + (value - 50000) * 0.035;
            if (value <= 200000) return 2830 + (value - 100000) * 0.04;
            if (value <= 250000) return 6830 + (value - 200000) * 0.0425;
            if (value <= 300000) return 8955 + (value - 250000) * 0.0475;
            if (value <= 500000) return 11330 + (value - 300000) * 0.05;
            return 21330 + (value - 500000) * 0.055;
        },
        firstHomeConcession: function (value, stampDuty) {
            // SA has no stamp duty exemption/concession for first home buyers
            return 0;
        }
    },
    TAS: {
        name: "Tasmania",
        fhog: 30000,
        fhogCap: 600000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 0,
        stampDutyConcessionRange: "50% discount on duty",
        calcStampDuty: function (value) {
            if (value <= 3000) return 50;
            if (value <= 25000) return 50 + (value - 3000) * 0.0175;
            if (value <= 75000) return 435 + (value - 25000) * 0.0225;
            if (value <= 200000) return 1560 + (value - 75000) * 0.035;
            if (value <= 375000) return 5935 + (value - 200000) * 0.04;
            if (value <= 725000) return 12935 + (value - 375000) * 0.0425;
            return 27810 + (value - 725000) * 0.045;
        },
        firstHomeConcession: function (value, stampDuty) {
            // TAS offers 50% duty discount for first home buyers
            return stampDuty * 0.5;
        }
    },
    ACT: {
        name: "Australian Capital Territory",
        fhog: 0,
        fhogCap: 0,
        fhogType: "N/A — HBCS instead",
        stampDutyExemptionThreshold: 1000000,
        stampDutyConcessionRange: "Full exemption up to $1M (income limits apply)",
        calcStampDuty: function (value) {
            if (value <= 260000) return value * 0.006;
            if (value <= 300000) return 1560 + (value - 260000) * 0.023;
            if (value <= 500000) return 2480 + (value - 300000) * 0.034;
            if (value <= 750000) return 9280 + (value - 500000) * 0.041;
            if (value <= 1000000) return 19530 + (value - 750000) * 0.0505;
            if (value <= 1455000) return 32155 + (value - 1000000) * 0.056;
            return 57635 + (value - 1455000) * 0.0575;
        },
        firstHomeConcession: function (value, stampDuty) {
            // ACT Home Buyer Concession Scheme — full exemption up to $1M
            if (value <= 1000000) return stampDuty;
            return 0;
        }
    },
    NT: {
        name: "Northern Territory",
        fhog: 10000,
        fhogCap: 750000,
        fhogType: "New homes only",
        stampDutyExemptionThreshold: 650000,
        stampDutyConcessionRange: "Full stamp duty offset up to $650K",
        calcStampDuty: function (value) {
            // NT uses a formula: D = (0.06571441 × V^2) + 15V, where V = value/1000
            const v = value / 1000;
            if (value <= 525000) {
                const duty = (0.06571441 * v * v) + 15 * v;
                return Math.max(0, Math.round(duty * 100) / 100);
            }
            return Math.round(value * 0.0495 * 100) / 100;
        },
        firstHomeConcession: function (value, stampDuty) {
            if (value <= 650000) return stampDuty;
            return 0;
        }
    }
};

// === Format Currency ===
function formatCurrency(amount) {
    return "$" + Math.round(amount).toLocaleString("en-AU");
}

// === Calculate LMI Estimate ===
function estimateLMI(propertyValue, deposit) {
    const lvr = ((propertyValue - deposit) / propertyValue) * 100;
    if (lvr <= 80) return 0;

    const loanAmount = propertyValue - deposit;
    let lmiRate;
    if (lvr <= 85) lmiRate = 0.01;
    else if (lvr <= 90) lmiRate = 0.022;
    else if (lvr <= 95) lmiRate = 0.04;
    else lmiRate = 0.06;

    return Math.round(loanAmount * lmiRate);
}

// === Populate Comparison Table ===
function populateComparisonTable() {
    const tbody = document.getElementById("comparison-body");
    const states = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"];

    states.forEach(function (key) {
        const s = stateData[key];
        const row = document.createElement("tr");
        row.innerHTML =
            "<td><strong>" + key + "</strong></td>" +
            "<td>" + (s.fhog > 0 ? formatCurrency(s.fhog) : "N/A") + "</td>" +
            "<td>" + (s.fhogCap > 0 ? formatCurrency(s.fhogCap) : "N/A") + "</td>" +
            "<td>" + s.fhogType + "</td>" +
            "<td>" + (s.stampDutyExemptionThreshold > 0 ? formatCurrency(s.stampDutyExemptionThreshold) : "N/A") + "</td>" +
            "<td>" + s.stampDutyConcessionRange + "</td>";
        tbody.appendChild(row);
    });
}

// === Main Calculation ===
function calculate(state, propertyValue, propertyType, income) {
    const data = stateData[state];
    if (!data) return null;

    // FHOG
    let fhogAmount = 0;
    let fhogEligible = false;
    let fhogMessage = "";
    if (data.fhog > 0 && propertyType === "new" && propertyValue <= data.fhogCap) {
        fhogAmount = data.fhog;
        fhogEligible = true;
        fhogMessage = "Eligible! New home under " + formatCurrency(data.fhogCap) + " in " + state + ".";
    } else if (data.fhog === 0) {
        fhogMessage = state + " does not offer FHOG. The Home Buyer Concession Scheme (HBCS) applies instead.";
    } else if (propertyType !== "new") {
        fhogMessage = "Not eligible. FHOG in " + state + " applies to new homes only.";
    } else {
        fhogMessage = "Not eligible. Property value exceeds the " + formatCurrency(data.fhogCap) + " cap.";
    }

    // Stamp Duty
    const fullStampDuty = Math.round(data.calcStampDuty(propertyValue));
    const concession = Math.round(data.firstHomeConcession(propertyValue, fullStampDuty));
    const stampDutyPayable = Math.max(0, fullStampDuty - concession);
    let stampMessage = "";
    if (concession >= fullStampDuty) {
        stampMessage = "Full stamp duty exemption applies.";
    } else if (concession > 0) {
        stampMessage = "Concession of " + formatCurrency(concession) + " applied. Full duty would be " + formatCurrency(fullStampDuty) + ".";
    } else {
        stampMessage = "No first home buyer concession applies at this property value.";
    }

    // FHSS
    const fhssMessage = "You can contribute up to $15,000/year (max $50,000 total) in voluntary super contributions taxed at 15%. This could save you thousands compared to saving in a standard bank account.";

    // Deposit calculations
    const deposit5 = propertyValue * 0.05;
    const deposit10 = propertyValue * 0.10;
    const deposit20 = propertyValue * 0.20;
    const depositMessage = "5%: " + formatCurrency(deposit5) + " | 10%: " + formatCurrency(deposit10) + " | 20%: " + formatCurrency(deposit20);

    // LMI (based on 10% deposit)
    const lmi10 = estimateLMI(propertyValue, deposit10);
    const lmi5 = estimateLMI(propertyValue, deposit5);
    let lmiMessage = "";
    if (lmi10 > 0) {
        lmiMessage = "With 10% deposit: ~" + formatCurrency(lmi10) + ". With 5% deposit: ~" + formatCurrency(lmi5) + ". No LMI with 20% deposit.";
    } else {
        lmiMessage = "No LMI required with a deposit of 20% or more.";
    }

    // Total upfront costs (using 10% deposit scenario)
    const totalUpfront = deposit10 + stampDutyPayable + lmi10;
    const totalWithGrant = totalUpfront - fhogAmount;
    let totalMessage = "Based on 10% deposit: " + formatCurrency(deposit10) + " deposit + " + formatCurrency(stampDutyPayable) + " stamp duty + " + formatCurrency(lmi10) + " LMI";
    if (fhogAmount > 0) {
        totalMessage += " minus " + formatCurrency(fhogAmount) + " FHOG.";
    } else {
        totalMessage += ".";
    }

    return {
        fhogAmount: fhogAmount,
        fhogMessage: fhogMessage,
        stampDutyPayable: stampDutyPayable,
        stampMessage: stampMessage,
        fhssMessage: fhssMessage,
        deposit10: deposit10,
        depositMessage: depositMessage,
        lmi10: lmi10,
        lmiMessage: lmiMessage,
        totalUpfront: Math.max(0, totalWithGrant),
        totalMessage: totalMessage
    };
}

// === Display Results ===
function displayResults(results) {
    document.getElementById("fhog-amount").textContent = formatCurrency(results.fhogAmount);
    document.getElementById("fhog-detail").textContent = results.fhogMessage;

    document.getElementById("stamp-amount").textContent = formatCurrency(results.stampDutyPayable);
    document.getElementById("stamp-detail").textContent = results.stampMessage;

    document.getElementById("fhss-amount").textContent = "Up to $50,000";
    document.getElementById("fhss-detail").textContent = results.fhssMessage;

    document.getElementById("deposit-amount").textContent = formatCurrency(results.deposit10);
    document.getElementById("deposit-detail").textContent = results.depositMessage;

    document.getElementById("lmi-amount").textContent = formatCurrency(results.lmi10);
    document.getElementById("lmi-detail").textContent = results.lmiMessage;

    document.getElementById("total-amount").textContent = formatCurrency(results.totalUpfront);
    document.getElementById("total-detail").textContent = results.totalMessage;

    // Color code FHOG
    const fhogAmountEl = document.getElementById("fhog-amount");
    fhogAmountEl.style.color = results.fhogAmount > 0 ? "#34d399" : "#f87171";

    document.getElementById("results").style.display = "block";
    document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
}

// === Event Listeners ===
document.getElementById("calc-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const state = document.getElementById("state").value;
    const propertyValue = parseFloat(document.getElementById("property-value").value);
    const propertyType = document.getElementById("property-type").value;
    const income = parseFloat(document.getElementById("income").value);

    if (!state || isNaN(propertyValue) || propertyValue <= 0) {
        alert("Please fill in all fields with valid values.");
        return;
    }

    const results = calculate(state, propertyValue, propertyType, income);
    if (results) {
        displayResults(results);
    }
});

// === Init ===
document.addEventListener("DOMContentLoaded", function () {
    populateComparisonTable();
});
