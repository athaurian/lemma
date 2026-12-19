---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q78"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 78
question_label: "Supp. #11"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. Show that a primary key in an $n$-ary relation is a primary key in any projection of this relation that contains this key as one of its fields.

## Hint

A primary key is a set of fields whose values determine the whole tuple. Projecting away other fields cannot create two tuples that agree on the key but differ elsewhere, because they would already agree on the key in the original relation.

## Solution

Let $K$ be a primary key of the $n$-ary relation $R$, so no two tuples of $R$ agree on all fields of $K$. Let $\pi$ be the projection onto a set of fields containing $K$. Suppose two tuples $t_1, t_2$ of $\pi(R)$ agree on $K$. They are projections of tuples $s_1, s_2 \in R$ with $s_1 \upharpoonright K = t_1 \upharpoonright K = t_2 \upharpoonright K = s_2 \upharpoonright K$. Since $K$ is a primary key of $R$, $s_1 = s_2$, hence $t_1 = t_2$. Therefore $K$ is a primary key of $\pi(R)$.
