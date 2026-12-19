---
id: "dm2-ik22-tutorial-01-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 1 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-01"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The paper labels this item under 'Materi : Bilangan Prima'."
---

## Problem

Tentukan faktorisasi prima dari bilangan 2310!

## Hint

Divide repeatedly by the smallest prime that still divides the number, starting with $2$, then $3$, then $5$, and stop when the quotient reaches $1$.

## Solution

Factor $2310$ step by step, always dividing by the smallest prime factor:

$$
\begin{aligned}
2310 &= 2 \cdot 1155 \\
1155 &= 3 \cdot 385 \\
385 &= 5 \cdot 77 \\
77 &= 7 \cdot 11 \\
11 &= 11 \cdot 1
\end{aligned}
$$

The quotient reaches $1$, so every factor has been found:

$$2310 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11$$

Every factor in this product is prime, so the factorization is complete.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

- $2310 = 2 \times 1155$
- $1155 = 3 \times 385$
- $385 = 5 \times 77$
- $77 = 7 \times 11$
- $11 = 11 \times 1 \to$ habis dibagi
- Karena: $2310 = 2 \times 3 \times 5 \times 7 \times 11$

Maka faktorisasi prima dari 2310 adalah 2, 3, 5, 7, dan 11.

Cross-checked with SymPy: `factorint(2310)` gives $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11$.
