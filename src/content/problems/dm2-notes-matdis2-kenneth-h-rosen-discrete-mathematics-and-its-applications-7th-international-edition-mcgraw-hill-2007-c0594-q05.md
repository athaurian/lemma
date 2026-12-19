---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q05
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 5
question_label: Exercise 5
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q05
---

## Problem

Determine whether the relation $R$ on the set of all Web pages is reflexive, symmetric, antisymmetric, and/or transitive, where $(a, b) \in R$ if and only if

a) everyone who has visited Web page $a$ has also visited Web page $b$.
b) there are no common links found on both Web page $a$ and Web page $b$.
c) there is at least one common link on Web page $a$ and Web page $b$.
d) there is a Web page that includes links to both Web page $a$ and Web page $b$.

## Hint

Write $V(a)$ for the set of visitors of page $a$ and $L(a)$ for the set of links on page $a$. Each condition becomes a statement about set containment or intersection, and the familiar properties of $\subseteq$ and $\cap$ settle most of the questions.

## Solution

a) Reflexive and transitive, not symmetric and not antisymmetric. $V(a) \subseteq V(a)$. Also $V(a) \subseteq V(b)$ and $V(b) \subseteq V(c)$ imply $V(a) \subseteq V(c)$. Not symmetric: one page can have more visitors than another. Not antisymmetric: two distinct pages with identical visitor sets are related both ways.

b) Symmetric only. $L(a) \cap L(b) = \emptyset$ is symmetric in $a$ and $b$. Not reflexive: a page with a link is not related to itself. Not antisymmetric: two distinct pages with disjoint link sets are related both ways. Not transitive: pages $a$ and $c$ can share a link $p$ while $b$ has no links ($a\,R\,b$ and $b\,R\,c$ but not $a\,R\,c$).

c) Symmetric only. Same reasoning: not reflexive (a page with no links), not antisymmetric (two pages sharing a link are related both ways), and not transitive ($a$ and $b$ share link $p$, $b$ and $c$ share link $q$, but $a$ and $c$ need share nothing).

d) Symmetric only. Having a page that links to both $a$ and $b$ is symmetric. It need not hold for $a = b$ (an unlinked page), two pages can be linked from the same page in both directions, and the property need not be transitive.