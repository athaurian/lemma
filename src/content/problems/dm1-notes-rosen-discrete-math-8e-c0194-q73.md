---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q73"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 73
question_label: "2.5 #25"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
audit_notes:
  - "The text layer reads 'from a finite list characters'; the word 'of' appears to be dropped by the PDF text layer. Transcribed as printed."
---

## Problem

Prove that if it is possible to label each element of an infinite set $S$ with a finite string of keyboard characters, from a finite list characters, where no two elements of $S$ have the same label, then $S$ is a countably infinite set.

## Hint

The set of all finite strings over a finite alphabet is countable, and $S$ injects into it by the labeling. An infinite subset of a countable set is countably infinite.

## Solution

Let $\Sigma$ be the finite alphabet of keyboard characters and $\Sigma^*$ the set of finite strings over $\Sigma$. The set $\Sigma^*$ is countable: for each $n$, $\Sigma^n$ is finite (it has $|\Sigma|^n$ elements), and $\Sigma^* = \bigcup_{n \ge 0} \Sigma^n$ is a countable union of finite sets, hence countable (list the strings by increasing length, and within each length in lexicographic order).

The labeling is a function $\ell: S \to \Sigma^*$ that is one-to-one, because no two elements of $S$ share a label. Hence $S$ is in bijection with the subset $\ell(S) \subseteq \Sigma^*$. A subset of a countable set is countable (Exercise 16), so $S$ is countable. Since $S$ is infinite, it is countably infinite.
