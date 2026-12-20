---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q082.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

A 10-pound monkey hangs at the end of a 20-foot chain that weighs $\frac{1}{2}$ pound per foot. How much work does it do in climbing the chain to the top? Assume that the end of the chain is attached to the monkey.

## Hint

When the monkey is $y$ feet up, it supports itself plus $20-y$ feet of chain, so the force is $10+\frac{1}{2}(20-y)$.

## Solution

The lower end of the chain rises with the monkey, so at height $y$ the hanging chain is $20-y$ feet long. The total weight to be raised is

$$F(y) = 10+\frac{1}{2}(20-y) = 20-\frac{y}{2}.$$

Therefore

$$W = \int_0^{20}\left(20-\frac{y}{2}\right)dy = 400-100 = 300\ \text{ft-lb}.$$

\boxed{300\ \text{ft-lb}}
