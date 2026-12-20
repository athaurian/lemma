---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q233"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 233
question_label: "Sample Test Problem 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q233.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

A right circular cylinder is measured to have a radius of $10\pm 0.02$ inches and a height of $6\pm 0.01$ inches. Calculate its volume and use differentials to give an estimate of the possible error.

## Hint

$V=\pi r^{2}h$, so $dV=2\pi rh\,dr+\pi r^{2}\,dh$.

## Solution

$$V=\pi(10)^{2}(6)=600\pi\approx 1885\ \text{cubic inches}.$$
With $dr=0.02$ and $dh=0.01$,
$$dV=2\pi rh\,dr+\pi r^{2}\,dh=2\pi(10)(6)(0.02)+\pi(100)(0.01)=2.4\pi+\pi=3.4\pi\approx 10.7.$$
The possible error is about $3.4\pi\approx 10.7$ cubic inches, less than $0.6\%$ of the volume.
