---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q65"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 65
question_label: "5.4 #47"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

47. Show that for all positive integers $m$ and $n$ there are sorted lists with $m$ elements and $n$ elements, respectively, such that Algorithm 10 uses $m+n-1$ comparisons to merge them into one sorted list.

## Hint

Interleave the two lists so that neither list runs out until only its largest element is left.

## Solution

Take

$$L_1 = 1, 2, \dots, m-1, m+n-1 \quad \text{and} \quad L_2 = m, m+1, \dots, m+n-2, m+n.$$

Both lists are increasing, $L_1$ has $m$ elements and $L_2$ has $n$ elements. Every element of the merged set except $m+n-1$ and $m+n$ is smaller than both of these two largest elements. Algorithm 10 removes one element per comparison, so before either $m+n-1$ or $m+n$ can be output, the other $m+n-2$ elements must be output, which takes $m+n-2$ comparisons. At that point one element remains in each list, and one more comparison decides their order, after which the other is appended. Total: $(m+n-2) + 1 = m+n-1$ comparisons.

(For example, with $m = 2$ and $n = 3$, the lists are $1,4$ and $2,3,5$, and the comparisons are $1$ vs $2$, $4$ vs $2$, $4$ vs $3$, $4$ vs $5$.)
