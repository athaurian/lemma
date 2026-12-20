---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q916"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 16
question_label: "8.3 Exercise 16"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q916.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_4^{\infty} \frac{dx}{(\pi-x)^{2/3}}$$

## Hint

Substitute $u = \pi-x$. The antiderivative is a cube root.

## Solution

Let $u = \pi - x$, $du = -dx$. Then

$$\int (\pi-x)^{-2/3}\,dx = -3(\pi-x)^{1/3} = 3(x-\pi)^{1/3}.$$

Hence

$$\int_4^{b} \frac{dx}{(\pi-x)^{2/3}} = \left[3(x-\pi)^{1/3}\right]_4^{b} = 3(b-\pi)^{1/3} - 3(4-\pi)^{1/3}.$$

As $b \to \infty$, $(b-\pi)^{1/3} \to \infty$, so the integral $\boxed{\text{diverges}}$.
