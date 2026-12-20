---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q103.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

Do Problem 3 if $\delta(x) = 1 + x^3$.

## Hint

Use the same center of mass formula with $\delta(x) = 1 + x^3$, so the integrals are $\int (x + x^4)\,dx$ and $\int (1 + x^3)\,dx$.

## Solution

With $\delta(x) = 1 + x^3$ on $[0, 7]$,

$$m = \int_0^7 (1 + x^3)\,dx = 7 + \frac{7^4}{4} = 7 + \frac{2401}{4} = \frac{2429}{4},$$

$$M = \int_0^7 x(1 + x^3)\,dx = \int_0^7 (x + x^4)\,dx = \frac{49}{2} + \frac{7^5}{5} = \frac{49}{2} + \frac{16807}{5} = \frac{33859}{10}.$$

Hence

$$\bar{x} = \frac{M}{m} = \frac{33859/10}{2429/4} = \frac{33859}{10} \cdot \frac{4}{2429} = \frac{67718}{12145} \approx 5.5758.$$

$$\boxed{\bar{x} = \frac{67718}{12145} \approx 5.576}$$
