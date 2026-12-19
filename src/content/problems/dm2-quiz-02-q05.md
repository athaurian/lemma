---
id: "dm2-quiz-02-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz Discrete Mathematics 2 - 02"
paper_slug: "dm2-quiz-02"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no exam paper is archived. The Problem section is recovered verbatim from the statement restated at the top of the solution file."
  - "Academic year and term are not printed in the file, so both are Unknown."
  - "Parts d and e of the statement continue on page 2 of the file."
---

## Problem

5. Tentukan closed form untuk fungsi pembangkit dari masing-masing barisan berikut.

a. $\langle -1, -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, \ldots \rangle$

b. $\langle 1, 3, 9, 27, 81, 243, 729, \ldots \rangle$

c. $\langle 0, 0, 3, -3, 3, -3, 3, -3, \ldots \rangle$

d. $\langle 1, 2, 1, 1, 1, 1, 1, 1, 1, \ldots \rangle$

e. $\langle 0, 1, 0, 1, 0, 1, 0, 1, 0, \ldots \rangle$

## Hint

Write $G(x) = \sum a_n x^n$ and recognize each series as a geometric series, possibly shifted or split into two pieces.

## Solution

Let $G(x) = \sum_{n \ge 0} a_n x^n$.

**(a)** $G(x) = -1 - x - x^2 - \cdots - x^6 = -(1 - x^7)/(1 - x) = (x^7 - 1)/(1 - x)$.

**(b)** A geometric series with ratio $3x$: $G(x) = 1/(1 - 3x)$.

**(c)** $G(x) = 3x^2 - 3x^3 + 3x^4 - \cdots = 3x^2(1 - x + x^2 - \cdots) = 3x^2/(1 + x)$.

**(d)** $G(x) = 1 + 2x + x^2 + x^3 + \cdots = (1 + x + x^2 + \cdots) + x = 1/(1-x) + x = (1 + x - x^2)/(1-x)$.

**(e)** $G(x) = x + x^3 + x^5 + \cdots = x/(1 - x^2)$.

Series expansion of each closed form reproduces the given terms.

## Rubric Notes

Official answers, verbatim:

- 5. a. $f(x) = -1 - x - x^2 - x^3 - x^4 - x^5 - x^6 = -(1 - x^{6+1})/(1 - x) = (x^{7} - 1)/1 - x$
- b. $f(x) = 1/(1 - 3x)$
- c. $f(x) = x^2 \cdot 3 \cdot (1/1+x)$
- d. $f(x) = (1/(1-x)) + x = (x - x^2)/(1-x)$
- e. $f(x) = x/(1 - x^2)$

[Verification Note: in (a) and (c) the rubric's shorthand is missing parentheses. $(x^{7} - 1)/1 - x$ equals $x^{7} - 1 - x$, while the intended value is $(x^{7} - 1)/(1 - x)$, and $1/1+x$ equals $1 + x$, while the intended value is $1/(1+x)$. In (d) the printed $(x - x^2)/(1-x)$ simplifies to $x$, whereas $\frac{1}{1-x} + x = \frac{1 + x - x^2}{1-x}$. SymPy series expansion confirms that $(x^7 - 1)/(1 - x)$, $1/(1 - 3x)$, $3x^2/(1+x)$, $(1 + x - x^2)/(1-x)$ and $x/(1 - x^2)$ reproduce the five given sequences.]
