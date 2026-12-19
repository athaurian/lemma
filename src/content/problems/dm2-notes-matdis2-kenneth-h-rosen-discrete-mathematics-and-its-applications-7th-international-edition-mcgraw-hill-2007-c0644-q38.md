---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q38"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 38
question_label: "9.6 #38"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Show that lexicographic order is a partial ordering on the set of strings from a poset.

## Hint

Order strings as in a dictionary: a string that is a prefix of another comes first, and otherwise the first differing character decides by the alphabet poset. Handle the prefix cases separately in each axiom.

## Solution

Let $(A, \preceq)$ be a poset and let $A^{*}$ be the set of finite strings over $A$. Define $s \preceq_{lex} t$ iff $s$ is a prefix of $t$, or at the first index $i$ where the strings differ, $s_i \preceq t_i$.

Reflexivity: every string is a prefix of itself.

Antisymmetry: suppose $s \preceq_{lex} t$ and $t \preceq_{lex} s$. If $s$ is a proper prefix of $t$, then $t \preceq_{lex} s$ would need $t$ to be a prefix of $s$ (impossible, $t$ is longer) or a first differing index (none exists, since $t$ extends $s$). So neither is a proper prefix of the other. Then both relations are decided at the first differing index $i$, giving $s_i \preceq t_i$ and $t_i \preceq s_i$, hence $s_i = t_i$ by antisymmetry, a contradiction. Therefore $s = t$.

Transitivity: suppose $s \preceq_{lex} t$ and $t \preceq_{lex} u$. If $s$ is a prefix of $u$, then $s \preceq_{lex} u$. Otherwise let $i$ be the first index where $s$ and $u$ differ. On every earlier index all three strings agree. If $t$ agrees with $s$ at index $i$, then $t$ and $u$ differ at $i$ first, so $s_i \preceq t_i \preceq u_i$. If $t$ differs from $s$ at $i$, then $s$ and $t$ differ first at $i$, so $s_i \preceq t_i$, and $t$ is a prefix of $u$ up to $i$ or $t_i \preceq u_i$, in both cases $t_i \preceq u_i$. Thus $s_i \preceq u_i$ and $s \preceq_{lex} u$.

Hence lexicographic order is a partial ordering on $A^{*}$.
