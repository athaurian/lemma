---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q100"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 100
question_label: "Supp. #33"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
references:
  - kind: problem
    label: "Exercise 32"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q99"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Show that in any group of $mn + 1$ people there is either a list of $m + 1$ people where a person in the list (except for the first person listed) is a descendant of the previous person on the list, or there are $n + 1$ people such that none of these people is a descendant of any of the other $n$ people. [Hint: Use Exercise 32.]

## Hint

Order people by the descendant relation and apply Dilworth: a poset of width at most $n$ splits into at most $n$ chains, and each chain is a lineage list.

## Solution

Consider the poset $P$ of the $mn + 1$ people ordered by the descendant relation (a transitive partial order).

Suppose the first alternative fails, so there is no list of $m + 1$ people in which each person is a descendant of the previous one. That means $P$ has no chain with $m + 1$ elements, that is, every chain has at most $m$ elements.

By Dilworth's theorem (Exercise 32), $P$ is a disjoint union of $k$ chains, where $k$ is the largest number of elements in an antichain. Since each chain has at most $m$ elements and there are $mn + 1$ people in total,

$$mn + 1 = |P| \le km,$$

so $k \ge n + 1$. The antichain of size $k \ge n + 1$ contains $n + 1$ people, none of whom is a descendant of another. This is the second alternative.

Hence at least one of the two alternatives always holds.
