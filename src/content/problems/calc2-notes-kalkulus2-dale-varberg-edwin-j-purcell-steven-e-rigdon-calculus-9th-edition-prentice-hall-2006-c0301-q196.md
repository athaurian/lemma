---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

Consider a wire with density $\delta(x)$, $0 \le x \le a$ and a random variable with PDF $f(x)$, $0 \le x \le a$. If $\delta(x) = f(x)$ for all $x$ in $[0, a]$, then the center of mass of the wire will equal the expectation of the random variable.

## Hint

Write both quantities as the same quotient and use that a PDF integrates to 1.

## Solution

The center of mass of the wire is

$$\bar{x} = \frac{\int_0^a x \delta(x)\, dx}{\int_0^a \delta(x)\, dx},$$

while the expectation is

$$E(X) = \int_0^a x f(x)\, dx.$$

Because $f$ is a PDF, $\int_0^a f(x)\, dx = 1$. With $\delta = f$,

$$\bar{x} = \frac{\int_0^a x f(x)\, dx}{1} = E(X).$$

$$\boxed{\text{True}}$$
