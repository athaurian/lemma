---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 5
question_label: "2.4 #5"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q05.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
references:
  - kind: section
    label: Section 4.2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 284
    excerpt: 4.2 Integer Representations and Algorithms EXAMPLE 1

---

## Problem

List the first 10 terms of each of these sequences.

a) the sequence that begins with 2 and in which each successive term is 3 more than the preceding term

b) the sequence that lists each positive integer three times, in increasing order

c) the sequence that lists the odd positive integers in increasing order, listing each odd integer twice

d) the sequence whose $n$th term is $n! - 2^n$

e) the sequence that begins with 3, where each succeeding term is twice the preceding term

f) the sequence whose first term is 2, second term is 4, and each succeeding term is the sum of the two preceding terms

g) the sequence whose $n$th term is the number of bits in the binary expansion of the number $n$ (defined in Section 4.2)

h) the sequence where the $n$th term is the number of letters in the English word for the index $n$

## Hint

For each description, generate the terms one at a time using the stated rule, starting from the given initial values.

## Solution

a) Arithmetic progression with first term $2$ and difference $3$: $\boxed{2, 5, 8, 11, 14, 17, 20, 23, 26, 29}$.

b) $\boxed{1, 1, 1, 2, 2, 2, 3, 3, 3, 4}$.

c) $\boxed{1, 1, 3, 3, 5, 5, 7, 7, 9, 9}$.

d) $n! - 2^n$ for $n = 1, \dots, 10$: $\boxed{-1, -2, -2, 8, 88, 656, 4912, 40064, 362368, 3627776}$.

e) Geometric progression with first term $3$ and ratio $2$: $\boxed{3, 6, 12, 24, 48, 96, 192, 384, 768, 1536}$.

f) Fibonacci-like recurrence $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$, $a_2 = 4$: $\boxed{2, 4, 6, 10, 16, 26, 42, 68, 110, 178}$.

g) The number of bits is $\lfloor \log_2 n \rfloor + 1$: $\boxed{1, 2, 2, 3, 3, 3, 3, 4, 4, 4}$.

h) Lengths of one, two, three, four, five, six, seven, eight, nine, ten: $\boxed{3, 3, 5, 4, 4, 3, 5, 5, 4, 3}$.
