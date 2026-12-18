---
id: "dm1-slides-barisan-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Latihan Barisan (Slides Discrete Mathematics 1)"
paper_slug: "dm1-slides-barisan"
question_number: 1
question_label: "Latihan"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-barisan-q01.py"
source_files:
  - "md_01/slides/barisan.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term, so both fields are Unknown."
  - "Only page 6 states a task. The other slides are definitions, non-task examples, or formula reference images."
---

## Problem

Dengan domain $n = \{0, 1, 2, \dots\}$

- $\{a_n\} = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$
  - $a_n = ?$
- $\{b_n\} = 1, 3, 5, 7, \dots$
  - $b_n = ?$
- $\{c_n\} = 1, -\frac{1}{4}, \frac{1}{9}, -\frac{1}{16}, \dots$
  - $c_n = ?$
- $\{d_n\} = 0, \frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \dots$
  - $d_n = ?$
- $\{e_n\} = 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, \dots$
  - $e_n = ?$

## Hint

Compare each term with its index. For $\{a_n\}$ the terms are successive powers of $\frac{1}{2}$, for $\{b_n\}$ they are consecutive odd numbers. For $\{c_n\}$ track the alternating sign and the square in the denominator separately. For $\{d_n\}$ compare each term with $1$, and for $\{e_n\}$ notice the terms repeat every five steps.

## Solution

**Part $\{a_n\}$.** The terms are $1 = \frac{1}{2^{0}}$, $\frac{1}{2} = \frac{1}{2^{1}}$, $\frac{1}{4} = \frac{1}{2^{2}}$, $\frac{1}{8} = \frac{1}{2^{3}}$, which are exactly the powers of $\frac{1}{2}$:

$$a_n = \frac{1}{2^{n}} = \boxed{2^{-n}}.$$

**Part $\{b_n\}$.** The terms are the odd numbers starting at $1$ and increase by $2$ each step. This is the arithmetic sequence with first term $1$ and difference $2$:

$$b_n = \boxed{2n + 1}.$$

**Part $\{c_n\}$.** The magnitudes are $1, \frac{1}{4}, \frac{1}{9}, \frac{1}{16}$, that is $\frac{1}{(n+1)^{2}}$ for $n = 0, 1, 2, 3$, and the signs alternate starting positive, giving

$$c_n = \boxed{\frac{(-1)^{n}}{(n+1)^{2}}}.$$

**Part $\{d_n\}$.** The terms are $\frac{0}{1}, \frac{1}{2}, \frac{2}{3}, \frac{3}{4}$, with numerator $n$ and denominator $n+1$:

$$d_n = \boxed{\frac{n}{n+1}}.$$

Equivalently $d_n = 1 - \frac{1}{n+1}$.

**Part $\{e_n\}$.** The list $0, 1, 2, 3, 4$ repeats forever, which makes $e_n$ the remainder of $n$ upon division by $5$:

$$e_n = n \bmod 5 = \boxed{n - 5\left\lfloor \frac{n}{5} \right\rfloor}.$$
