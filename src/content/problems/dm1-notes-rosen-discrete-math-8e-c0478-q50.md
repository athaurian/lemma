---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q50"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 50
question_label: "50"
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
  - "Theorem 3 is the box distribution formula n!/(n1!...nk!) for distinguishable objects and boxes."
references:
  - kind: theorem
    label: Theorem 4
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 475
    excerpt: THEOREM 4 The number of ways to distribute n distinguishable objects into k distinguishable boxes so that ni objects are placed into box i, i = 1, 2, … , k, equals n! . n1 ! n2 ! ⋯ nk ! Theorem 4 can be proved using the product rule. We leave the details as Exercise 49. It can also be proved (see Exercise 50) by setting up a one-to-one correspondence between the permutations counted by Theorem 3 and the ways to distribute objects counted by Theorem 4. INDISTINGUISHABLE OBJECTS AND DISTINGUISHABLE BOXES Counting the num-
  - kind: theorem
    label: Theorem 3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 473
    excerpt: THEOREM 3 The number of diﬀerent permutations of n objects, where there are n1 indistinguishable objects of type 1, n2 indistinguishable objects of type 2, … , and nk indistinguishable objects of type k, is n! . n1 ! n2 ! ⋯ nk !

---

## Problem

Prove Theorem 4 by first setting up a one-to-one correspondence between permutations of $n$ objects with $n_i$ indistinguishable objects of type $i$, $i = 1, 2, 3, \ldots, k$, and the distributions of $n$ objects in $k$ boxes such that $n_i$ objects are placed in box $i$, $i = 1, 2, 3, \ldots, k$ and then applying Theorem 3.

## Hint

Map each multiset permutation to the positions occupied by each type. Show the map is invertible, then use the box-counting formula.

## Solution

Theorem 4 states that the number of permutations of $n$ objects with $n_i$ indistinguishable objects of type $i$ is $n!/(n_1!\cdots n_k!)$.

Define a map $\varphi$ from multiset permutations to distributions of $n$ distinguishable positions into $k$ distinguishable boxes. Given a permutation $p$ of the multiset, place position $j$ into box $i$ when the object at position $j$ has type $i$. Box $i$ then contains exactly $n_i$ positions.

The map $\varphi$ is a bijection.

- Injective: if two permutations differ at some position $j$, that position lies in a different box, so the distributions differ.
- Surjective: given a distribution of the $n$ positions into boxes with box $i$ holding $n_i$ positions, fill the positions in box $i$ with type $i$. This produces a multiset permutation $p$ with $\varphi(p)$ equal to the distribution.

Theorem 3 counts the distributions of $n$ distinguishable objects into $k$ distinguishable boxes with $n_i$ objects in box $i$ as $n!/(n_1!\cdots n_k!)$. Since $\varphi$ is a bijection, the number of multiset permutations equals this same value, which proves Theorem 4.
