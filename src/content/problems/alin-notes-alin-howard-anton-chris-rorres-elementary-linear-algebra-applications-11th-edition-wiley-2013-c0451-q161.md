---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 22
question_label: "22"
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

22. Prove that if $T : V \to W$ is an isomorphism, then so is $T^{-1} : W \to V$.

## Hint

$T^{-1}$ is a bijection because $T$ is. For linearity, apply $T$ to both sides of the identities you want.

## Solution

Since $T$ is one-to-one and onto, $T^{-1} : W \to V$ exists and is a bijection, with inverse $T$.

To prove that $T^{-1}$ is linear, let $w_1, w_2 \in W$ and let $v_1 = T^{-1}(w_1)$, $v_2 = T^{-1}(w_2)$, so that $T(v_1) = w_1$ and $T(v_2) = w_2$. By the linearity of $T$,
$$T(v_1 + v_2) = w_1 + w_2 \quad \text{and} \quad T(cv_1) = cw_1.$$
Applying $T^{-1}$ gives
$$T^{-1}(w_1 + w_2) = v_1 + v_2 = T^{-1}(w_1) + T^{-1}(w_2) \quad \text{and} \quad T^{-1}(cw_1) = cv_1 = cT^{-1}(w_1).$$
So $T^{-1}$ is linear, hence an isomorphism.
