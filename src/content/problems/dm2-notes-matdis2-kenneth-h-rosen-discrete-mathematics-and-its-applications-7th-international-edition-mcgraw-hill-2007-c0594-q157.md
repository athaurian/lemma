---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q157"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 157
question_label: "Exercise 30"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
references:
  - kind: lemma
    label: "Lemma 1"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 622
    excerpt: 'Let $A$ be a set with $n$ elements, and let $R$ be a relation on $A$. If there is a path of length at least one in $R$ from $a$ to $b$, then there is such a path with length not exceeding $n$. Moreover, when $a \neq b$, if there is a path of length at least one in $R$ from $a$ to $b$, then there is such a path with length not exceeding $n - 1$.'
has_diagram: false
has_illegible: false
---

## Problem

Finish the proof of the case when $a \neq b$ in Lemma 1.

## Hint

Take a shortest path from $a$ to $b$ and show that all of its vertices are distinct when the endpoints differ.

## Solution

Lemma 1 states that if a path from $a$ to $b$ exists in $R$, where $A$ has $n$ elements, then one exists of length at most $n$, and of length at most $n - 1$ when $a \neq b$.

Proof of the case $a \neq b$. Suppose a path from $a$ to $b$ exists and let $x_0 = a, x_1, \dots, x_m = b$ be one of shortest length, with $m \ge 1$. If two vertices of this path coincided, say $x_i = x_j$ with $0 \le i < j \le m$, then deleting the circuit $x_i, x_{i+1}, \dots, x_j$ would leave the path $x_0, \dots, x_i, x_{j+1}, \dots, x_m$ from $a$ to $b$ with length $i + (m - j) < m$, contradicting minimality. Hence the $m + 1$ vertices $x_0, \dots, x_m$ are pairwise distinct elements of $A$. Since $A$ has $n$ elements, $m + 1 \le n$, that is, $m \le n - 1$. This proves the case $a \neq b$ and completes the proof of Lemma 1.
