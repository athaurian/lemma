---
id: dm1-notes-rosen-discrete-math-8e-c0194-q43
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 43
question_label: '2.4 #43'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q44
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q44
---

## Problem

Find a formula for $\sum_{k=0}^{m} \lfloor \sqrt{k} \rfloor$, when $m$ is a positive integer.

## Hint

Group the terms by the value of $\lfloor \sqrt{k} \rfloor$: the value $j$ occurs for $k = j^2, \dots, (j+1)^2 - 1$, that is, $2j+1$ times, except for the final incomplete block.

## Solution

Let $r = \lfloor \sqrt{m} \rfloor$. For $1 \le j \le r-1$, the value $\lfloor \sqrt{k} \rfloor = j$ occurs exactly for $k = j^2, j^2+1, \dots, (j+1)^2 - 1$, which is $(j+1)^2 - j^2 = 2j + 1$ values. The value $0$ occurs only at $k = 0$ and contributes nothing. The final block has value $r$ for $k = r^2, \dots, m$, that is, $m - r^2 + 1$ values. Therefore

$$
\sum_{k=0}^{m} \lfloor \sqrt{k} \rfloor = \sum_{j=1}^{r-1} j(2j+1) + r\left(m - r^2 + 1\right).
$$

Using $\sum_{j=1}^{r-1} j = \frac{(r-1)r}{2}$ and $\sum_{j=1}^{r-1} j^2 = \frac{(r-1)r(2r-1)}{6}$,

$$
\sum_{j=1}^{r-1} j(2j+1) = \frac{(r-1)r(2r-1)}{3} + \frac{(r-1)r}{2} = \frac{(r-1)r(4r+1)}{6}.
$$

So

$$
\boxed{\sum_{k=0}^{m} \lfloor \sqrt{k} \rfloor = \frac{(r-1)r(4r+1)}{6} + r\left(m - r^2 + 1\right), \quad r = \lfloor \sqrt{m} \rfloor.}
$$
