---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 90 / book p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to\infty}\dfrac{a_0x^n + a_1x^{n-1} + \cdots + a_{n-1}x + a_n}{b_0x^n + b_1x^{n-1} + \cdots + b_{n-1}x + b_n}$, where $a_0 \ne 0$, $b_0 \ne 0$, and $n$ is a natural number.

## Hint

Divide numerator and denominator by $x^n$.

## Solution

Dividing by $x^n$,
$$\frac{a_0 + a_1/x + \cdots + a_n/x^n}{b_0 + b_1/x + \cdots + b_n/x^n} \to \frac{a_0}{b_0}$$
since every term with a positive power of $x$ in the denominator tends to $0$.
