---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q121"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 36
question_label: "36*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

The well-ordering property can be used to show that there is a unique greatest common divisor of two positive integers. Let $a$ and $b$ be positive integers, and let $S$ be the set of positive integers of the form $as + bt$, where $s$ and $t$ are integers.

a) Show that $S$ is nonempty.

b) Use the well-ordering property to show that $S$ has a smallest element $c$.

c) Show that if $d$ is a common divisor of $a$ and $b$, then $d$ is a divisor of $c$.

d) Show that $c \mid a$ and $c \mid b$. [Hint: First, assume that $c \nmid a$. Then $a = qc + r$, where $0 < r < c$. Show that $r \in S$, contradicting the choice of $c$.]

e) Conclude from (c) and (d) that the greatest common divisor of $a$ and $b$ exists. Finish the proof by showing that this greatest common divisor is unique.

## Hint

a) $a = a \cdot 1 + b \cdot 0 \in S$. b) $S$ is a nonempty set of positive integers. c) $c = as + bt$. d) $r = a - qc = a(1 - qs) + b(-qt)$. e) $c$ is a common divisor divisible by every common divisor.

## Solution

**a)** $a = a \cdot 1 + b \cdot 0$ is positive and of the required form, so $S \neq \emptyset$.

**b)** $S$ is a nonempty set of positive integers, so by the well-ordering property it has a least element $c = as + bt$ for some integers $s, t$.

**c)** If $d \mid a$ and $d \mid b$, then $d \mid as + bt = c$.

**d)** Suppose $c \nmid a$. Write $a = qc + r$ with $0 < r < c$ (division algorithm). Then
$$r = a - qc = a - q(as + bt) = a(1 - qs) + b(-qt),$$
so $r \in S$ is positive and smaller than $c$, contradicting the minimality of $c$. Hence $c \mid a$, and symmetrically $c \mid b$.

**e)** By (d), $c$ is a common divisor of $a$ and $b$, and by (c) every common divisor of $a$ and $b$ divides $c$, hence is at most $c$. So $c$ is the greatest common divisor. It is unique: if $c'$ is another greatest common divisor, then $c' \mid c$ and $c \mid c'$, and both are positive, so $c = c'$.
