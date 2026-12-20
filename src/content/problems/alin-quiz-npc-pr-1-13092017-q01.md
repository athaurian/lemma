---
id: "alin-quiz-npc-pr-1-13092017-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 1
question_label: "A.1"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\frac{1}{x} + y + 2z = 5$'
  - key: 'b'
    text: '$a - \log_3 10 b + c = \frac{d}{4}$'
  - key: 'c'
    text: '$2\cos\pi x + 3e^y + z = 10$, e adalah bilangan natural.'
  - key: 'd'
    text: '$x(x + 1) + 5 = 1$'
  - key: 'e'
    text: '$p = q$'
correct_choice:
  - 'b'
  - 'e'
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Option b is printed as log_3 10 b with a visible space between 10 and b, read as (log_3 10) times b, which is a constant coefficient. Under the alternative reading log_3(10b) the answer would be e only."
---

## Problem

1. [3] Berikut ini yang merupakan persamaan linier adalah… (jawaban bisa lebih dari 1)

a. $\frac{1}{x} + y + 2z = 5$

b. $a - \log_3 10 b + c = \frac{d}{4}$

c. $2\cos\pi x + 3e^y + z = 10$, e adalah bilangan natural.

d. $x(x + 1) + 5 = 1$

e. $p = q$

## Hint

An equation is linear when every variable appears only to the first power: no denominators, no products of variables, and no variables inside functions such as $\log$, $\cos$ or $e^{(\cdot)}$.

## Solution

A linear equation in variables $x_1, \dots, x_n$ can be written as $a_1x_1 + \dots + a_nx_n = b$ with constants $a_i$ and $b$.

- a is not linear: $x$ occurs in the denominator, $1/x$.
- b is linear: $\log_3 10$ is a constant, so the equation reads $a + c - (\log_3 10)\,b - \tfrac{1}{4}d = 0$, first power in each of $a, b, c, d$.
- c is not linear: $\cos\pi x$ and $e^y$ are nonlinear in $x$ and $y$.
- d is not linear: it expands to $x^2 + x + 4 = 0$.
- e is linear: $p = q$ is $p - q = 0$.

Hence b and e are linear equations.