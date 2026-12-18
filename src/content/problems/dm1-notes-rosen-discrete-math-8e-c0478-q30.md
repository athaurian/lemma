---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that there are $C(n + r - q_1 - q_2 - \cdots - q_r - 1, n - q_1 - q_2 - \cdots - q_r)$ different unordered selections of $n$ objects of $r$ different types that include at least $q_1$ objects of type one, $q_2$ objects of type two, $\ldots$, and $q_r$ objects of type $r$.

## Hint

Set aside the required objects first, then count the remaining selection with stars and bars.

## Solution

Let $Q = q_1 + q_2 + \cdots + q_r$. An unordered selection is a multiset of size $n$ over $r$ types, described by counts $(x_1, \ldots, x_r)$ with $x_i \ge q_i$ and $x_1 + \cdots + x_r = n$.

Set aside $q_i$ objects of each type $i$. The remaining $n - Q$ objects form an arbitrary multiset over the same $r$ types, so they are counted by nonnegative solutions of

$$y_1 + \cdots + y_r = n - Q.$$

By stars and bars this number is

$$\binom{(n-Q) + r - 1}{r - 1} = \binom{n - Q + r - 1}{n - Q},$$

which is exactly

$$\boxed{\binom{n + r - q_1 - \cdots - q_r - 1}{n - q_1 - \cdots - q_r}}.$$

Each valid selection corresponds to exactly one such $(y_1,\ldots,y_r)$ and vice versa, so the count is correct. This requires $n \ge Q$, since otherwise no selection satisfies the minimums.
