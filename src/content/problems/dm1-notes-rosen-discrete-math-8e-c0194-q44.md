---
id: dm1-notes-rosen-discrete-math-8e-c0194-q44
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 44
question_label: '2.4 #44'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q43
---

## Problem

Find a formula for $\sum_{k=0}^{m} \lfloor \sqrt[3]{k} \rfloor$, when $m$ is a positive integer.

## Hint

Group by the value of $\lfloor \sqrt[3]{k} \rfloor$: the value $j$ occurs $(j+1)^3 - j^3 = 3j^2 + 3j + 1$ times, except for the final incomplete block.

## Solution

Let $r = \lfloor \sqrt[3]{m} \rfloor$. For $1 \le j \le r-1$, the value $\lfloor \sqrt[3]{k} \rfloor = j$ occurs for $k = j^3, \dots, (j+1)^3 - 1$, that is, $3j^2 + 3j + 1$ values. The value $0$ occurs at $k = 0$ and contributes nothing. The final block has value $r$ for $k = r^3, \dots, m$, that is, $m - r^3 + 1$ values. Thus

$$
\sum_{k=0}^{m} \lfloor \sqrt[3]{k} \rfloor = \sum_{j=1}^{r-1} j\left(3j^2 + 3j + 1\right) + r\left(m - r^3 + 1\right).
$$

With $s = r - 1$,

$$
\sum_{j=1}^{r-1} \left(3j^3 + 3j^2 + j\right) = 3\frac{s^2(s+1)^2}{4} + 3\frac{s(s+1)(2s+1)}{6} + \frac{s(s+1)}{2} = \frac{(s+1)^2 s(3s+4)}{4} = \frac{r^2(r-1)(3r+1)}{4}.
$$

So

$$
\boxed{\sum_{k=0}^{m} \lfloor \sqrt[3]{k} \rfloor = \frac{r^2(r-1)(3r+1)}{4} + r\left(m - r^3 + 1\right), \quad r = \lfloor \sqrt[3]{m} \rfloor.}
$$
