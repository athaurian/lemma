---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q200"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 74
question_label: "74"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

74. Suppose that $f$ is a function from $A$ to $B$, where $A$ and $B$ are finite sets with $|A| = |B|$. Show that $f$ is one-to-one if and only if it is onto.

## Hint

The image $f(A)$ has $|A|$ elements exactly when $f$ is one-to-one, and it is always a subset of $B$, which has the same size as $A$.

## Solution

Let $m = |A| = |B|$ and note that $f(A) \subseteq B$.

($\Rightarrow$) If $f$ is one-to-one, the $m$ elements of $A$ have $m$ distinct images, so $|f(A)| = m = |B|$. Since $f(A) \subseteq B$ and $B$ is finite with the same size, $f(A) = B$: $f$ is onto.

($\Leftarrow$) If $f$ is onto, $f(A) = B$ and $|f(A)| = m = |A|$. If two different elements of $A$ had the same image, the image set would have fewer than $m$ elements, a contradiction. Hence $f$ is one-to-one.
