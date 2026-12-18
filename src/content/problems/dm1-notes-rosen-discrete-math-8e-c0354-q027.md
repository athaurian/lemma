---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q027"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 27
question_label: "27*"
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
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that for every positive integer $n$,
$$1 + \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} + \cdots + \frac{1}{\sqrt{n}} > 2(\sqrt{n+1} - 1).$$

## Hint

Basis $n = 1$. In the inductive step use $\sqrt{k+2} + \sqrt{k+1} \ge 2\sqrt{k+1}$ to bound $2(\sqrt{k+2} - \sqrt{k+1})$.

## Solution

Let $P(n)$ be the inequality for a positive integer $n$.

**Basis step ($n = 1$).** $1 > 2(\sqrt{2} - 1) \approx 0.828$, since $\sqrt2 < \frac32$.

**Inductive step.** Assume $P(k)$: $1 + \frac{1}{\sqrt2} + \cdots + \frac{1}{\sqrt{k}} > 2(\sqrt{k+1} - 1)$. Then
$$1 + \cdots + \frac{1}{\sqrt{k+1}} > 2(\sqrt{k+1} - 1) + \frac{1}{\sqrt{k+1}}.$$
Now
$$2(\sqrt{k+2} - \sqrt{k+1}) = \frac{2}{\sqrt{k+2} + \sqrt{k+1}} \le \frac{2}{2\sqrt{k+1}} = \frac{1}{\sqrt{k+1}},$$
because $\sqrt{k+2} \ge \sqrt{k+1}$. Hence the sum exceeds $2(\sqrt{k+1} - 1) + 2(\sqrt{k+2} - \sqrt{k+1}) = 2(\sqrt{k+2} - 1)$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
