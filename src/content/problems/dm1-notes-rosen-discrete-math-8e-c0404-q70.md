---
id: dm1-notes-rosen-discrete-math-8e-c0404-q70
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 70
question_label: '5.4 #52'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q68
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

52. Describe the quick sort algorithm using pseudocode.

## Hint

Write the split into two sublists, the recursive calls, and the concatenation.

## Solution

```
procedure quicksort(L = a1, a2, ..., an)
    if n <= 1 then return L
    else
        L1 := the elements of a2, ..., an that are less than a1, in the order they arise
        L2 := the elements of a2, ..., an that are greater than a1, in the order they arise
        return (quicksort(L1) , a1 , quicksort(L2))
```

Here $\cdot$ denotes concatenation. If the list may contain elements equal to the pivot, they can be placed in either sublist, for example $L_2$ can be defined as the elements greater than or equal to $a_1$.
