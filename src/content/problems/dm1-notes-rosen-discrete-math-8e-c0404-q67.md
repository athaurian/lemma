---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q67"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 67
question_label: "5.4 #49 (∗)"
points: null
language: "en"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

∗49. Prove that the merge sort algorithm is correct.

## Hint

Use strong induction on the length $n$ of the list. You will need that merging two sorted lists produces a sorted list containing exactly their elements.

## Solution

Algorithm 9 sorts a list $L$ of $n$ elements by splitting it into $L_1$ and $L_2$ of sizes $\lfloor n/2 \rfloor$ and $\lceil n/2 \rceil$, sorting each recursively, and merging the results.

First note that Algorithm 10 (merge) is correct: if $L_1$ and $L_2$ are sorted, then repeatedly moving the smaller of the two front elements into the output list keeps the output sorted, because that front element is no larger than any remaining element of either list. When one list empties, the other is already sorted and every one of its elements is at least the last output element, so appending it keeps the result sorted. The output contains exactly the elements of $L_1$ together with those of $L_2$.

Now prove by strong induction on $n$ that `mergesort(L)` returns the elements of $L$ in nondecreasing order.

**Basis step.** $n = 1$: the list is returned unchanged, and a one-element list is sorted.

**Inductive step.** Let $n > 1$ and assume the algorithm is correct for all lists of length less than $n$. The two sublists $L_1$ and $L_2$ each have length less than $n$, so by the inductive hypothesis `mergesort(L1)` and `mergesort(L2)` are sorted and contain exactly the elements of $L_1$ and $L_2$. By the correctness of merge, `merge(mergesort(L1), mergesort(L2))` is sorted and contains exactly the elements of $L$. So `mergesort(L)` sorts $L$.

By strong induction, the merge sort algorithm is correct for every list.
