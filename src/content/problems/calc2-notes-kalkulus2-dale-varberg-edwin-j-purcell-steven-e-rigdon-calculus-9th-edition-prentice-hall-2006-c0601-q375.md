---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q375"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 32
question_label: "12.2 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q375.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that, for the gas law of Problem 31,

$$V\frac{\partial P}{\partial V} + T\frac{\partial P}{\partial T} = 0 \quad \text{and} \quad \frac{\partial P}{\partial V}\frac{\partial V}{\partial T}\frac{\partial T}{\partial P} = -1$$

## Hint

$P = kT/V$, $V = kT/P$, $T = PV/k$.

## Solution

From $P = kT/V$:

$$\frac{\partial P}{\partial V} = -\frac{kT}{V^2}, \qquad \frac{\partial P}{\partial T} = \frac{k}{V}.$$

Then

$$V\left(-\frac{kT}{V^2}\right) + T\left(\frac{k}{V}\right) = -\frac{kT}{V}+\frac{kT}{V} = 0.$$

Also $\frac{\partial V}{\partial T} = \frac{k}{P}$ and $\frac{\partial T}{\partial P} = \frac{V}{k}$, so

$$\left(-\frac{kT}{V^2}\right)\left(\frac{k}{P}\right)\left(\frac{V}{k}\right) = -\frac{kT}{VP} = -1,$$

since $PV = kT$.
