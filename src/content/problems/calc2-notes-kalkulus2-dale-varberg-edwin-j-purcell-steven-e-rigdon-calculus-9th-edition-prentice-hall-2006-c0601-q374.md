---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q374"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 31
question_label: "12.2 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q374.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

According to the ideal gas law, the pressure, temperature, and volume of a gas are related by $PV = kT$, where $k$ is a constant. Find the rate of change of pressure (pounds per square inch) with respect to temperature when the temperature is $300$ K if the volume is kept fixed at $100$ cubic inches.

## Hint

Solve for $P$ as a function of $T$ and $V$, then differentiate with respect to $T$.

## Solution

$$P = \frac{kT}{V} \implies \frac{\partial P}{\partial T} = \frac{k}{V}.$$

At $V = 100$:

$$\frac{\partial P}{\partial T} = \frac{k}{100} = \frac{P}{T}\Big|_{T=300}.$$

So the pressure changes at the rate $k/100$ pounds per square inch per kelvin (equivalently $P/300$, where $P$ is the pressure at that state).
