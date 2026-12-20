---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q584
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 84
question_label: '84'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Suppose that $f$ is differentiable and that there are real numbers $x_1$ and $x_2$ such that $f(x_1) = x_2$ and $f(x_2) = x_1$. Let $g(x) = f(f(f(f(x))))$. Show that $g'(x_1) = g'(x_2)$.

## Hint

Compute $g'$ with the Chain Rule, then evaluate at $x_1$ and $x_2$ using $f(x_1) = x_2$ and $f(x_2) = x_1$.

## Solution

By the Chain Rule,

$$g'(x) = f'(f(f(f(x)))) \cdot f'(f(f(x))) \cdot f'(f(x)) \cdot f'(x).$$

At $x = x_1$, using $f(x_1) = x_2$ and $f(x_2) = x_1$:

$$f(x_1) = x_2, \quad f(f(x_1)) = x_1, \quad f(f(f(x_1))) = x_2, \quad f(f(f(f(x_1)))) = x_1,$$

so

$$g'(x_1) = f'(x_2) \cdot f'(x_1) \cdot f'(x_2) \cdot f'(x_1) = (f'(x_1)f'(x_2))^2.$$

At $x = x_2$, using $f(x_2) = x_1$ and $f(x_1) = x_2$:

$$f(x_2) = x_1, \quad f(f(x_2)) = x_2, \quad f(f(f(x_2))) = x_1, \quad f(f(f(f(x_2)))) = x_2,$$

so

$$g'(x_2) = f'(x_1) \cdot f'(x_2) \cdot f'(x_1) \cdot f'(x_2) = (f'(x_1)f'(x_2))^2.$$

Both expressions are equal. Therefore

$$g'(x_1) = g'(x_2).$$
