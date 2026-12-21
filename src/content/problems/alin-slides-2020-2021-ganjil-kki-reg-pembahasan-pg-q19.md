---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q19"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 19
question_label: "19"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{distance}(u, v) = \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$'
  - key: "b"
    text: '$|u + v| = |u - v|$ if and only if $\langle u, v \rangle = 0$'
  - key: "c"
    text: '$|u + v|^{2} = |u|^{2} + |v|^{2}$'
  - key: "d"
    text: 'For every vector $u$ and $v$ in inner product space $V$ with $\alpha$ as the angle between $u$ and $v$, $-1 \le \cos \alpha \le 1$ holds'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The item is flawed: a and c are both only conditionally true. The discussion highlights d, which is true by Cauchy-Schwarz whenever the angle is defined."
---

## Problem

The INCORRECT statement is ...

a. $\operatorname{distance}(u, v) = \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$

b. $|u + v| = |u - v|$ if and only if $\langle u, v \rangle = 0$

c. $|u + v|^{2} = |u|^{2} + |v|^{2}$

d. For every vector $u$ and $v$ in inner product space $V$ with $\alpha$ as the angle between $u$ and $v$, $-1 \le \cos \alpha \le 1$ holds

## Hint

Expand $|u + v|^{2}$ and $|u - v|^{2}$, and recall the triangle inequality.

## Solution

- a. Incorrect in general. The triangle inequality gives $\operatorname{distance}(u, v) \le \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$, with equality only when $z$ lies between $u$ and $v$. In $R$ with $u = 0$, $v = 1$, $z = 2$: the left side is $1$ and the right side is $3$.
- b. Correct: $|u + v|^{2} - |u - v|^{2} = 4\langle u, v \rangle$, so equal lengths are equivalent to $\langle u, v \rangle = 0$.
- c. Not true in general either: $|u + v|^{2} = |u|^{2} + |v|^{2} + 2\langle u, v \rangle$, which equals $|u|^{2} + |v|^{2}$ only when $u$ and $v$ are orthogonal.
- d. Correct by Cauchy-Schwarz, since $\cos \alpha = \frac{\langle u, v \rangle}{|u||v|}$ for nonzero $u$ and $v$.

Option d is the intended answer: the identity $|u + v|^{2} = |u|^{2} + |v|^{2}$ fails whenever $u$ and $v$ are not orthogonal. Note that a is only conditionally true as well, so the item has more than one defect. (Option d itself is a true theorem when the angle is defined, so the source key is mathematically questionable.)

## Rubric Notes

Moodle review: Question 19, Incorrect, Mark 0.00 out of 1.00. The selected answer a was marked wrong. The discussion highlights d and puts a check next to b and c.
