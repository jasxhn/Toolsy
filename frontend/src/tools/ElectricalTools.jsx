import { useState } from "react";
import { Field, NumberInput, OutputBox, ResetButton } from "./shared.jsx";

const format = (value, digits = 3) => Number(value.toFixed(digits)).toLocaleString(undefined, { maximumFractionDigits: digits });
const validNonnegative = (value) => value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;
const validPositive = (value) => value !== "" && Number.isFinite(Number(value)) && Number(value) > 0;

function ResultRows({ rows }) {
  return <div className="electrical-result-rows">{rows.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>;
}

function ValidationMessage({ children }) {
  return children ? <p className="tool-hint electrical-hint">{children}</p> : null;
}

export function ElectricityBillCalculator() {
  const [units, setUnits] = useState("");
  const [rate, setRate] = useState("");
  const [fixed, setFixed] = useState("");
  const fixedCharge = fixed === "" ? 0 : Number(fixed);
  const valid = validNonnegative(units) && validNonnegative(rate) && (fixed === "" || validNonnegative(fixed));
  const bill = valid ? Number(units) * Number(rate) + fixedCharge : null;
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid">
      <Field label="Electricity consumption (kWh)"><NumberInput min="0" value={units} onChange={(event) => setUnits(event.target.value)} placeholder="e.g. 240"/></Field>
      <Field label="Electricity rate (₹ / kWh)"><NumberInput min="0" value={rate} onChange={(event) => setRate(event.target.value)} placeholder="e.g. 7.5"/></Field>
      <Field label="Fixed charges (₹) · optional"><NumberInput min="0" value={fixed} onChange={(event) => setFixed(event.target.value)} placeholder="e.g. 50"/></Field>
    </div>
    {bill !== null && <><OutputBox label="Estimated electricity bill" value={`₹${format(bill, 2)}`}><strong>₹{format(bill, 2)}</strong></OutputBox><ResultRows rows={[["Consumption", `${format(Number(units))} kWh`], ["Rate", `₹${format(Number(rate), 2)} / kWh`], ["Fixed charges", `₹${format(fixedCharge, 2)}`]]}/></>}
    <ValidationMessage>{(units || rate || fixed) && !valid ? "Enter valid non-negative numbers for consumption, rate and fixed charges." : "Bill estimate = consumption × rate + optional fixed charges."}</ValidationMessage>
    <p className="tool-note">Actual electricity bills may include taxes, duties and additional charges not included here.</p>
    <ResetButton onClick={() => { setUnits(""); setRate(""); setFixed(""); }}/>
  </div>;
}

export function EnergyConsumptionCalculator() {
  const [power, setPower] = useState("");
  const [hours, setHours] = useState("");
  const [days, setDays] = useState("");
  const valid = validNonnegative(power) && validNonnegative(hours) && validNonnegative(days);
  const daily = valid ? Number(power) * Number(hours) / 1000 : null;
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid three-fields">
      <Field label="Appliance power (W)"><NumberInput min="0" value={power} onChange={(event) => setPower(event.target.value)} placeholder="e.g. 1000"/></Field>
      <Field label="Hours of use per day"><NumberInput min="0" value={hours} onChange={(event) => setHours(event.target.value)} placeholder="e.g. 5"/></Field>
      <Field label="Number of days"><NumberInput min="0" value={days} onChange={(event) => setDays(event.target.value)} placeholder="e.g. 30"/></Field>
    </div>
    {daily !== null && <><OutputBox label={`Energy over ${format(Number(days))} days`} value={`${format(daily * Number(days))} kWh`}><strong>{format(daily * Number(days))} <small>kWh</small></strong></OutputBox><ResultRows rows={[["Daily consumption", `${format(daily)} kWh`], ["Monthly estimate (30 days)", `${format(daily * 30)} kWh`], ["Total for entered days", `${format(daily * Number(days))} kWh`]]}/></>}
    <p className="tool-note">Energy (kWh) = Power (W) × Hours × Days ÷ 1,000. Monthly estimate uses 30 days.</p>
    <ValidationMessage>{(power || hours || days) && !valid ? "Enter valid non-negative numbers in all fields." : ""}</ValidationMessage>
    <ResetButton onClick={() => { setPower(""); setHours(""); setDays(""); }}/>
  </div>;
}

function UnitConverter({ title, options, initialFrom, initialTo }) {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const value = Number(amount);
  const result = validNonnegative(amount) ? value * options.find((unit) => unit.id === from).base / options.find((unit) => unit.id === to).base : null;
  const invalid = amount !== "" && result === null;
  return <div className="tool-content electrical-tool">
    <div className="converter-row">
      <Field label="Value"><NumberInput min="0" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Enter a value"/></Field>
      <Field label="From"><select className="control-input" value={from} onChange={(event) => setFrom(event.target.value)}>{options.map((unit) => <option key={unit.id} value={unit.id}>{unit.label}</option>)}</select></Field>
      <span className="converter-arrow">→</span>
      <Field label="To"><select className="control-input" value={to} onChange={(event) => setTo(event.target.value)}>{options.map((unit) => <option key={unit.id} value={unit.id}>{unit.label}</option>)}</select></Field>
    </div>
    {result !== null && <OutputBox label={`${from} → ${to}`} value={`${format(result, 8)} ${to}`}><strong>{format(result, 8)} <small>{to}</small></strong></OutputBox>}
    <ValidationMessage>{invalid ? `Enter a valid non-negative ${title.toLowerCase()} value.` : `Convert ${title.toLowerCase()} units directly in your browser.`}</ValidationMessage>
    <ResetButton onClick={() => setAmount("")}/>
  </div>;
}

const powerUnits = [{ id: "W", label: "Watts (W)", base: 1 }, { id: "kW", label: "Kilowatts (kW)", base: 1000 }, { id: "MW", label: "Megawatts (MW)", base: 1e6 }, { id: "HP", label: "Horsepower (HP)", base: 745.6998715822702 }];
const voltageUnits = [{ id: "V", label: "Volts (V)", base: 1 }, { id: "mV", label: "Millivolts (mV)", base: 0.001 }, { id: "kV", label: "Kilovolts (kV)", base: 1000 }];
const currentUnits = [{ id: "A", label: "Amperes (A)", base: 1 }, { id: "mA", label: "Milliamperes (mA)", base: 0.001 }, { id: "µA", label: "Microamperes (µA)", base: 0.000001 }];

export function ElectricalPowerConverter() {
  return <UnitConverter title="power" options={powerUnits} initialFrom="W" initialTo="kW"/>;
}
export function VoltageConverter() {
  return <UnitConverter title="voltage" options={voltageUnits} initialFrom="V" initialTo="kV"/>;
}
export function CurrentConverter() {
  return <UnitConverter title="current" options={currentUnits} initialFrom="A" initialTo="mA"/>;
}

const ohmFields = { V: ["Voltage", "V"], I: ["Current", "A"], R: ["Resistance", "Ω"], P: ["Power", "W"] };
function solveOhmsLaw(first, firstValue, second, secondValue) {
  const values = { [first]: firstValue, [second]: secondValue };
  const pair = [first, second].sort().join("");
  let formula = "";
  if (pair === "IV") {
    if (values.I === 0) return { error: "Current must be greater than zero to calculate resistance." };
    values.R = values.V / values.I; values.P = values.V * values.I; formula = "R = V / I; P = V × I";
  } else if (pair === "RV") {
    if (values.R === 0) return { error: "Resistance must be greater than zero to calculate current." };
    values.I = values.V / values.R; values.P = values.V * values.I; formula = "I = V / R; P = V × I";
  } else if (pair === "PV") {
    if (values.V === 0) return { error: "Voltage must be greater than zero to calculate current from power." };
    values.I = values.P / values.V;
    if (values.I > 0) values.R = values.V / values.I;
    formula = values.I > 0 ? "I = P / V; R = V / I" : "I = P / V; resistance is not finite when current is zero";
  } else if (pair === "IR") {
    values.V = values.I * values.R; values.P = values.V * values.I; formula = "V = I × R; P = V × I";
  } else if (pair === "IP") {
    if (values.I === 0) return { error: "Current must be greater than zero to calculate voltage from power." };
    values.V = values.P / values.I; values.R = values.V / values.I; formula = "V = P / I; R = V / I";
  } else if (pair === "PR") {
    if (values.R === 0) return { error: "Resistance must be greater than zero to calculate voltage from power." };
    values.V = Math.sqrt(values.P * values.R); values.I = values.V / values.R; formula = "V = √(P × R); I = V / R";
  }
  if (Object.values(values).some((value) => !Number.isFinite(value))) return { error: "These values do not produce a finite result." };
  return { values, formula };
}

export function OhmsLawCalculator() {
  const [first, setFirst] = useState("V");
  const [second, setSecond] = useState("I");
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const inputsValid = validNonnegative(firstValue) && validNonnegative(secondValue) && (first !== "R" || Number(firstValue) > 0) && (second !== "R" || Number(secondValue) > 0);
  const result = inputsValid ? solveOhmsLaw(first, Number(firstValue), second, Number(secondValue)) : null;
  function updateFirst(value) { setFirst(value); if (value === second) setSecond(first); }
  function updateSecond(value) { setSecond(value); if (value === first) setFirst(second); }
  const choices = Object.keys(ohmFields);
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid">
      <Field label="First known value"><select className="control-input" value={first} onChange={(event) => updateFirst(event.target.value)}>{choices.filter((key) => key !== second).map((key) => <option key={key} value={key}>{ohmFields[key][0]} ({ohmFields[key][1]})</option>)}</select><NumberInput min="0" value={firstValue} onChange={(event) => setFirstValue(event.target.value)} placeholder={`Enter ${ohmFields[first][0].toLowerCase()}`}/></Field>
      <Field label="Second known value"><select className="control-input" value={second} onChange={(event) => updateSecond(event.target.value)}>{choices.filter((key) => key !== first).map((key) => <option key={key} value={key}>{ohmFields[key][0]} ({ohmFields[key][1]})</option>)}</select><NumberInput min="0" value={secondValue} onChange={(event) => setSecondValue(event.target.value)} placeholder={`Enter ${ohmFields[second][0].toLowerCase()}`}/></Field>
    </div>
    {result?.error && <div className="form-error" role="alert">{result.error}</div>}
    {result?.values && <><OutputBox label="Calculated electrical values" value={Object.entries(result.values).map(([key, value]) => `${ohmFields[key][0]}: ${format(value, 6)} ${ohmFields[key][1]}`).join("\n")}><ResultRows rows={Object.entries(result.values).map(([key, value]) => [ohmFields[key][0], `${format(value, 6)} ${ohmFields[key][1]}`])}/></OutputBox><p className="tool-note">Calculation: {result.formula}</p></>}
    {!result && <ValidationMessage>{(firstValue || secondValue) && !inputsValid ? "Enter valid non-negative values. Resistance must be greater than zero." : "Choose any two different known values to calculate the remaining values."}</ValidationMessage>}
    <div className="formula-reference"><span>OHM'S LAW FORMULAS</span><code>V = I × R</code><code>I = V / R</code><code>R = V / I</code><code>P = V × I</code></div>
    <ResetButton onClick={() => { setFirst("V"); setSecond("I"); setFirstValue(""); setSecondValue(""); }}/>
  </div>;
}

export function ElectricalEnergyCostEstimator() {
  const [power, setPower] = useState("");
  const [hours, setHours] = useState("");
  const [rate, setRate] = useState("");
  const hoursValid = validNonnegative(hours) && Number(hours) <= 24;
  const valid = validNonnegative(power) && hoursValid && validNonnegative(rate);
  const dailyKwh = valid ? Number(power) * Number(hours) / 1000 : null;
  const dailyCost = dailyKwh === null ? null : dailyKwh * Number(rate);
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid three-fields">
      <Field label="Appliance power (W)"><NumberInput min="0" value={power} onChange={(event) => setPower(event.target.value)} placeholder="e.g. 1500"/></Field>
      <Field label="Operating hours per day"><NumberInput min="0" max="24" value={hours} onChange={(event) => setHours(event.target.value)} placeholder="e.g. 4"/></Field>
      <Field label="Electricity price (₹ / kWh)"><NumberInput min="0" value={rate} onChange={(event) => setRate(event.target.value)} placeholder="e.g. 7"/></Field>
    </div>
    {dailyKwh !== null && <><OutputBox label="Estimated monthly cost · 30 days" value={`₹${format(dailyCost * 30, 2)}`}><strong>₹{format(dailyCost * 30, 2)}</strong></OutputBox><ResultRows rows={[["Daily energy", `${format(dailyKwh)} kWh`], ["Monthly energy", `${format(dailyKwh * 30)} kWh`], ["Yearly energy", `${format(dailyKwh * 365)} kWh`], ["Daily cost", `₹${format(dailyCost, 2)}`], ["Yearly cost", `₹${format(dailyCost * 365, 2)}`]]}/></>}
    <ValidationMessage>{(power || hours || rate) && !valid ? "Enter non-negative values and operating hours between 0 and 24." : "Energy = power × operating hours ÷ 1,000; monthly estimate uses 30 days."}</ValidationMessage>
    <ResetButton onClick={() => { setPower(""); setHours(""); setRate(""); }}/>
  </div>;
}

export function ThreePhasePowerCalculator() {
  const [voltage, setVoltage] = useState("");
  const [current, setCurrent] = useState("");
  const [factor, setFactor] = useState("");
  const valid = validNonnegative(voltage) && validNonnegative(current) && validNonnegative(factor) && Number(factor) <= 1;
  const watts = valid ? Math.sqrt(3) * Number(voltage) * Number(current) * Number(factor) : null;
  return <div className="tool-content electrical-tool">
    <p className="tool-note">Balanced three-phase system · real power calculation</p>
    <div className="tool-form-grid three-fields">
      <Field label="Line voltage (V)"><NumberInput min="0" value={voltage} onChange={(event) => setVoltage(event.target.value)} placeholder="e.g. 400"/></Field>
      <Field label="Line current (A)"><NumberInput min="0" value={current} onChange={(event) => setCurrent(event.target.value)} placeholder="e.g. 10"/></Field>
      <Field label="Power factor (0–1)"><NumberInput min="0" max="1" value={factor} onChange={(event) => setFactor(event.target.value)} placeholder="e.g. 0.85"/></Field>
    </div>
    {watts !== null && <><OutputBox label="Three-phase real power" value={`${format(watts, 2)} W · ${format(watts / 1000, 4)} kW`}><strong>{format(watts, 2)} <small>W</small></strong></OutputBox><ResultRows rows={[["Power in kilowatts", `${format(watts / 1000, 4)} kW`], ["System", "Balanced three-phase"]]}/></>}
    <ValidationMessage>{(voltage || current || factor) && !valid ? "Enter non-negative voltage and current, and a power factor between 0 and 1." : "P = √3 × line voltage × current × power factor."}</ValidationMessage>
    <ResetButton onClick={() => { setVoltage(""); setCurrent(""); setFactor(""); }}/>
  </div>;
}

export function EnergySavingsCalculator() {
  const [previous, setPrevious] = useState("");
  const [current, setCurrent] = useState("");
  const [rate, setRate] = useState("");
  const valid = validNonnegative(previous) && validNonnegative(current) && (rate === "" || validNonnegative(rate));
  const saved = valid ? Number(previous) - Number(current) : null;
  const percentage = valid && Number(previous) > 0 ? saved / Number(previous) * 100 : null;
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid">
      <Field label="Previous consumption (kWh)"><NumberInput min="0" value={previous} onChange={(event) => setPrevious(event.target.value)} placeholder="e.g. 500"/></Field>
      <Field label="Current consumption (kWh)"><NumberInput min="0" value={current} onChange={(event) => setCurrent(event.target.value)} placeholder="e.g. 420"/></Field>
      <Field label="Electricity rate (₹ / kWh) · optional"><NumberInput min="0" value={rate} onChange={(event) => setRate(event.target.value)} placeholder="e.g. 7.5"/></Field>
    </div>
    {saved !== null && <><OutputBox label={saved >= 0 ? "Energy saved" : "Increase in consumption"} value={`${format(saved)} kWh`}><strong>{format(saved)} <small>kWh</small></strong></OutputBox><ResultRows rows={[["Energy change", `${format(saved)} kWh`], ["Percentage savings", percentage === null ? "Not available (previous use is zero)" : `${format(percentage, 2)}%`], ...(rate !== "" ? [["Estimated financial savings", `₹${format(saved * Number(rate), 2)}`]] : [])]}/></>}
    <ValidationMessage>{(previous || current || rate) && !valid ? "Enter valid non-negative consumption values and an optional non-negative rate." : "Energy saved = previous consumption − current consumption. Negative values mean usage increased."}</ValidationMessage>
    <ResetButton onClick={() => { setPrevious(""); setCurrent(""); setRate(""); }}/>
  </div>;
}

export function IoTDataUsageCalculator() {
  const [reading, setReading] = useState("");
  const [unit, setUnit] = useState("bytes");
  const [perHour, setPerHour] = useState("");
  const [devices, setDevices] = useState("");
  const [days, setDays] = useState("");
  const integersValid = [perHour, devices, days].every((value) => value !== "" && Number.isSafeInteger(Number(value)) && Number(value) >= 0) && Number(devices) >= 1;
  const valid = validNonnegative(reading) && integersValid;
  const totalBytes = valid ? Number(reading) * (unit === "kilobytes" ? 1000 : 1) * Number(perHour) * 24 * Number(devices) * Number(days) : null;
  return <div className="tool-content electrical-tool">
    <div className="tool-form-grid">
      <Field label="Data per reading"><NumberInput min="0" value={reading} onChange={(event) => setReading(event.target.value)} placeholder="e.g. 256"/></Field>
      <Field label="Reading unit"><select className="control-input" value={unit} onChange={(event) => setUnit(event.target.value)}><option value="bytes">Bytes</option><option value="kilobytes">Kilobytes (KB)</option></select></Field>
      <Field label="Readings per hour"><NumberInput min="0" step="1" value={perHour} onChange={(event) => setPerHour(event.target.value)} placeholder="e.g. 4"/></Field>
      <Field label="Number of devices"><NumberInput min="1" step="1" value={devices} onChange={(event) => setDevices(event.target.value)} placeholder="e.g. 25"/></Field>
      <Field label="Number of days"><NumberInput min="0" step="1" value={days} onChange={(event) => setDays(event.target.value)} placeholder="e.g. 30"/></Field>
    </div>
    {totalBytes !== null && <><OutputBox label="Estimated total data generated" value={`${format(totalBytes / 1e3, 2)} KB · ${format(totalBytes / 1e6, 4)} MB · ${format(totalBytes / 1e9, 6)} GB`}><strong>{format(totalBytes / 1e6, 4)} <small>MB</small></strong></OutputBox><ResultRows rows={[["Total bytes", `${format(totalBytes, 0)} B`], ["Kilobytes (decimal)", `${format(totalBytes / 1e3, 2)} KB`], ["Gigabytes (decimal)", `${format(totalBytes / 1e9, 6)} GB`]]}/></>}
    <ValidationMessage>{(reading || perHour || devices || days) && !valid ? "Enter a non-negative data size and whole-number readings, devices (at least 1), and days." : "Estimate = data per reading × readings/hour × 24 × devices × days. Uses decimal units (1 KB = 1,000 bytes)."}</ValidationMessage>
    <p className="tool-note">This is an estimate; protocol overhead, retries and metadata can increase actual network usage.</p>
    <ResetButton onClick={() => { setReading(""); setUnit("bytes"); setPerHour(""); setDevices(""); setDays(""); }}/>
  </div>;
}

const electricalTools = {
  "electricity-bill-calculator": ElectricityBillCalculator,
  "energy-consumption-calculator": EnergyConsumptionCalculator,
  "electrical-power-converter": ElectricalPowerConverter,
  "voltage-converter": VoltageConverter,
  "current-converter": CurrentConverter,
  "ohms-law-calculator": OhmsLawCalculator,
  "electrical-energy-cost-estimator": ElectricalEnergyCostEstimator,
  "three-phase-power-calculator": ThreePhasePowerCalculator,
  "energy-savings-calculator": EnergySavingsCalculator,
  "iot-data-usage-calculator": IoTDataUsageCalculator
};

export default function ElectricalTools({ toolId }) {
  const Component = electricalTools[toolId];
  return Component ? <Component/> : null;
}
