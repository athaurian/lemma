---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q074"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 74
question_label: "74"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Exercise 19
    id: dm1-notes-rosen-discrete-math-8e-c0354-q019

---

## Problem

Show that we cannot use mathematical induction to prove that $\sum_{j=1}^{n} 1/j^2 < 2$ for all positive integers $n$, but that this inequality is a consequence of the inequality proved by mathematical induction in Exercise 19.

## Hint

The natural inductive step would need $\sum_{j \le k} 1/j^2 + 1/(k+1)^2 < 2$ from $\sum_{j \le k} 1/j^2 < 2$, which does not follow. Exercise 19 gives a stronger strict bound.

## Solution

**Why the induction fails.** Suppose the inductive hypothesis is $\sum_{j=1}^{k} 1/j^2 < 2$. Then
$$\sum_{j=1}^{k+1} \frac{1}{j^2} < 2 + \frac{1}{(k+1)^2},$$
which is weaker than what is needed, namely $< 2$. So the inductive step does not go through with this hypothesis. (The statement is true, but the hypothesis is too weak to prove it.)

**Why Exercise 19 implies it.** Exercise 19 proves that $1 + \frac14 + \cdots + \frac{1}{n^2} < 2 - \frac1n$ for every integer $n > 1$. Since $2 - \frac1n < 2$, it follows that $\sum_{j=1}^{n} 1/j^2 < 2$ for all $n > 1$, and for $n = 1$ the sum is $1 < 2$.
