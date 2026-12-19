---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q50"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 50
question_label: "Exercise 50"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that $a_{n-k}$ can be expressed in terms of $a_n$, $\nabla a_n$, $\nabla^2 a_n$, $\ldots$, $\nabla^k a_n$.

## Hint

Induct on $k$ using $\nabla^i a_{n-1} = \nabla^i a_n - \nabla^{i+1} a_n$.

## Solution

We prove the explicit formula
$$a_{n-k} = \sum_{i=0}^{k} (-1)^i \binom{k}{i} \nabla^i a_n$$
by induction on $k$, where $\nabla^0 a_n = a_n$.

Base cases: $k = 0$ is trivial, and $k = 1$ is Exercise 48.

Inductive step: assume the formula for $k$. Then
$$a_{n-(k+1)} = \sum_{i=0}^{k} (-1)^i \binom{k}{i} \nabla^i a_{n-1}.$$
Since $\nabla^i a_{n-1} = \nabla^i a_n - \nabla^{i+1} a_n$, the coefficient of $\nabla^j a_n$ is
$$(-1)^j \binom{k}{j} + (-1)^j \binom{k}{j-1} = (-1)^j \binom{k+1}{j},$$
where a binomial coefficient with an out-of-range index is 0. Hence
$$a_{n-(k+1)} = \sum_{j=0}^{k+1} (-1)^j \binom{k+1}{j} \nabla^j a_n,$$
which completes the induction.
