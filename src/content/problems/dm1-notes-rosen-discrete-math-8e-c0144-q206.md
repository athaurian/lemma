---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q206"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 80
question_label: "80"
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
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0144-q205
has_diagram: false
has_illegible: false
---

## Problem

80. a) Show that a partial function from $A$ to $B$ can be viewed as a function $f^*$ from $A$ to $B \cup \{u\}$, where $u$ is not an element of $B$ and

$$f^*(a) = \begin{cases} f(a) & \text{if } a \text{ belongs to the domain of definition of } f \\ u & \text{if } f \text{ is undefined at } a. \end{cases}$$

b) Using the construction in (a), find the function $f^*$ corresponding to each partial function in Exercise 79.

## Hint

For (a) check that $f^*$ is defined on all of $A$ and assigns exactly one value to each $a$. For (b) take each function of Exercise 79 and replace "undefined" by the value $u$.

## Solution

a) Every $a \in A$ either lies in the domain of definition of $f$, where $f(a) \in B$ is a single value, or does not, where $f^*(a) = u$. In both cases exactly one element of $B \cup \{u\}$ is assigned, so $f^*$ is a well-defined function on all of $A$. Moreover $u \notin B$, so $f^*$ encodes exactly where $f$ was undefined, and $f$ is recovered by restricting $f^*$ to the domain of definition.

b) For the functions of Exercise 79:

a) $f^* : \mathbb{Z} \to \mathbb{R} \cup \{u\}$, $f^*(n) = 1/n$ for $n \ne 0$ and $f^*(0) = u$.

b) $f^* = f$ (the function is total): $f^*(n) = \lceil n/2 \rceil$ for all $n \in \mathbb{Z}$.

c) $f^* : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Q} \cup \{u\}$, $f^*(m, n) = m/n$ for $n \ne 0$ and $f^*(m, 0) = u$.

d) $f^* = f$ (total): $f^*(m, n) = mn$.

e) $f^* : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z} \cup \{u\}$, $f^*(m, n) = m - n$ for $m > n$ and $f^*(m, n) = u$ for $m \le n$.
