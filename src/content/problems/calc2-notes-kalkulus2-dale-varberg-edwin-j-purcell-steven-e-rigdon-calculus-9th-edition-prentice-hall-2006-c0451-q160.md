---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Which of the improper integrals converge?

$$\int_2^{\infty} \frac{1}{x\ln x}\,dx$$

## Hint

Substitute $u = ln x$.

## Solution

With $u = \ln x$, $du = dx/x$:

$$\int_2^{b} \frac{dx}{x\ln x} = \int_{\ln 2}^{\ln b} \frac{du}{u} = \ln\ln b - \ln\ln 2 \to \infty.$$

The integral diverges, as the comparison with the harmonic integral $\int du/u$ shows.
