---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $T : V \to W$ is a one-to-one linear transformation, then $T^{-1} : R(T) \to V$ is a one-to-one linear transformation.

## Hint

$T^{-1}$ is defined on the range by $T^{-1}(w) = v$ where $T(v) = w$. Show that this rule is both linear and injective, using the linearity and injectivity of $T$.

## Solution

Since $T$ is one-to-one, each $w \in R(T)$ has exactly one preimage $v$ with $T(v) = w$, so $T^{-1} : R(T) \to V$ is well defined.

One-to-one: suppose $T^{-1}(w_1) = T^{-1}(w_2) = v$. Applying $T$ gives $w_1 = T(v) = w_2$. Hence $T^{-1}$ maps distinct vectors of $R(T)$ to distinct vectors of $V$.

Linear: let $w_1, w_2 \in R(T)$ with $w_i = T(v_i)$, and let $a, b$ be scalars. Then $aw_1 + bw_2 = aT(v_1) + bT(v_2) = T(av_1 + bv_2)$, so
$$T^{-1}(aw_1 + bw_2) = av_1 + bv_2 = aT^{-1}(w_1) + bT^{-1}(w_2).$$
Hence $T^{-1}$ is linear as well.
