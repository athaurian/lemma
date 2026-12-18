---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q075"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 75
question_label: "75"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that we want to prove that
$$\sum_{j=1}^{n} j/(j+1)! < 1$$
for all positive integers $n$.

a) Show that if we try to prove this inequality using mathematical induction, the basis step works, but the inductive step fails.

b) Show that mathematical induction can be used to prove the stronger inequality
$$\sum_{j=1}^{n} j/(j+1)! \le 1 - 1/(n+1)!$$
for all positive integers $n$, implying that the weaker inequality is also true.

## Hint

In (a) the hypothesis gives only $\sum_{j \le k+1} < 1 + (k+1)/(k+2)!$. In (b) prove the closed form by induction: $\frac{1}{(k+1)!} - \frac{k+1}{(k+2)!} = \frac{1}{(k+2)!}$.

## Solution

**a)** The basis step is $\frac12 < 1$, true. If the inductive hypothesis is $\sum_{j=1}^{k} j/(j+1)! < 1$, then
$$\sum_{j=1}^{k+1} \frac{j}{(j+1)!} < 1 + \frac{k+1}{(k+2)!},$$
which is greater than 1, so the inductive step fails: the hypothesis is too weak.

**b)** Prove the stronger inequality by induction. Basis ($n = 1$): $\frac12 = 1 - \frac{1}{2!}$. Inductive step: assume $\sum_{j=1}^{k} j/(j+1)! \le 1 - 1/(k+1)!$. Then
$$\sum_{j=1}^{k+1} \frac{j}{(j+1)!} \le 1 - \frac{1}{(k+1)!} + \frac{k+1}{(k+2)!} = 1 - \frac{k+2}{(k+2)!} + \frac{k+1}{(k+2)!} = 1 - \frac{1}{(k+2)!},$$
which is the claim for $k+1$. Since $1 - 1/(n+1)! < 1$, the weaker inequality follows.
