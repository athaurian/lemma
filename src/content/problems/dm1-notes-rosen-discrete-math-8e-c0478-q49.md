---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q49"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Starred exercise in the source."
references:
  - kind: theorem
    label: Theorem 4
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 475
    excerpt: THEOREM 4 The number of ways to distribute n distinguishable objects into k distinguishable boxes so that ni objects are placed into box i, i = 1, 2, … , k, equals n! . n1 ! n2 ! ⋯ nk ! Theorem 4 can be proved using the product rule. We leave the details as Exercise 49. It can also be proved (see Exercise 50) by setting up a one-to-one correspondence between the permutations counted by Theorem 3 and the ways to distribute objects counted by Theorem 4. INDISTINGUISHABLE OBJECTS AND DISTINGUISHABLE BOXES Counting the num-

---

## Problem

Use the product rule to prove Theorem 4, by first placing objects in the first box, then placing objects in the second box, and so on.

## Hint

Theorem 4 counts permutations of $n$ objects with $n_i$ indistinguishable objects of type $i$. Count instead the ways to fill $k$ boxes of sizes $n_1, \ldots, n_k$ and invoke the product rule.

## Solution

Theorem 4 states that the number of permutations of $n$ objects with $n_i$ indistinguishable objects of type $i$, for $i = 1, \ldots, k$, where $n_1 + \cdots + n_k = n$, is

$$\frac{n!}{n_1!\,n_2!\cdots n_k!}.$$

Consider $k$ distinguishable boxes, where box $i$ must receive exactly $n_i$ of the $n$ distinct objects.

- Box 1: choose $n_1$ of the $n$ objects, in $\binom{n}{n_1}$ ways.
- Box 2: choose $n_2$ of the remaining $n - n_1$ objects, in $\binom{n-n_1}{n_2}$ ways.
- In general, box $i$ receives $n_i$ of the remaining objects, in $\binom{n - n_1 - \cdots - n_{i-1}}{n_i}$ ways.

The product rule gives

$$\binom{n}{n_1}\binom{n-n_1}{n_2}\cdots\binom{n_{k-1}}{n_k} = \frac{n!}{n_1!\,n_2!\cdots n_k!}.$$

Each distribution of objects into boxes corresponds to exactly one permutation of the multiset: list the objects of type 1 in box 1's order, then type 2, and so on. Conversely, each multiset permutation determines the contents of every box. The counts agree, which proves Theorem 4.
