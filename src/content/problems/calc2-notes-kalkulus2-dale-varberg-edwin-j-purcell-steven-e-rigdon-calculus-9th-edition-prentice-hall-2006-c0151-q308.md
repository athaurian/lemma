---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q308
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q308.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Suppose that the farmer of Problem 10 has 180 feet of fence and wants the pen to adjoin to the whole side of the 100-foot barn, as shown in Figure 20. What should the dimensions be for maximum area? Note that $0 \le x \le 40$ in this case.

## Hint

The barn covers 100 feet of the pen's top side. If the pen extends $a$ feet past the barn, then $100 + 2a + 2x = 180$.

## Solution

In Figure 20 the pen is a rectangle whose top side lies along the barn and extends $a \ge 0$ feet past the barn's right end, while $x$ is the depth of the pen. The fenced part of the top side is $a$, the bottom side is $100 + a$, and the two ends are $x$:

$$a + (100 + a) + 2x = 180 \implies a + x = 40.$$

So $a = 40 - x$ with $0 \le x \le 40$, and the area is

$$A(x) = (100 + a)x = (140 - x)x = 140x - x^{2}.$$

$$A'(x) = 140 - 2x > 0 \quad \text{on } [0,40],$$

so $A$ is increasing and the maximum is at $x = 40$ (then $a = 0$):

$$\boxed{A = 100 \cdot 40 = 4000\ \text{ft}^{2}}$$

The pen should be $100$ feet along the barn by $40$ feet deep.
