---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

8. The map $(u_1, u_2, \ldots, u_n, \ldots) \to (0, u_1, u_2, \ldots, u_n, \ldots)$ from $\mathbb{R}^{\infty}$ to $\mathbb{R}^{\infty}$.

## Hint

The map shifts a sequence one place to the right. Which sequences are missed?

## Solution

No, it is not an isomorphism. It is linear and one-to-one: the image sequence determines $(u_1, u_2, \ldots)$ as its entries from position $2$ onward, so the kernel is $\{0\}$.

It is not onto, because no sequence whose first entry is nonzero, such as $(1, 0, 0, \ldots)$, is in the range: every image starts with $0$. In infinite dimension an injective linear map need not be surjective, so being one-to-one is not enough here.
