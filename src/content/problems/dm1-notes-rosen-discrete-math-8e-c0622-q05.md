---
id: dm1-notes-rosen-discrete-math-8e-c0622-q05
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 5
question_label: '5'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q05
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q05
---

## Problem

5. Determine whether the relation $R$ on the set of all Web pages is reflexive, symmetric, antisymmetric, and/or transitive, where $(a, b) \in R$ if and only if

   a) everyone who has visited Web page $a$ has also visited Web page $b$.

   b) there are no common links found on both Web page $a$ and Web page $b$.

   c) there is at least one common link on Web page $a$ and Web page $b$.

   d) there is a Web page that includes links to both Web page $a$ and Web page $b$.

## Hint

Model each Web page by the set of its visitors (parts a) or the set of its links (parts b, c, d), and translate each condition into a statement about those sets.

## Solution

Write $V(a)$ for the set of visitors of page $a$ and $L(a)$ for the set of links on page $a$.

a) $V(a) \subseteq V(b)$: reflexive, since $V(a) \subseteq V(a)$. Transitive, since $\subseteq$ is transitive. Not symmetric, and not antisymmetric: two different pages can have exactly the same visitor set, giving both $(a, b)$ and $(b, a)$ with $a \neq b$.

b) $L(a) \cap L(b) = \emptyset$: symmetric. Not reflexive, because a page with at least one link shares that link with itself. Not antisymmetric, since two different pages with disjoint link sets are related in both directions. Not transitive: $a$ and $b$ may share no link, $b$ and $c$ may share no link, while $a$ and $c$ share one.

c) $L(a) \cap L(b) \neq \emptyset$: symmetric. Not reflexive (a page with no links has no common link with itself). Not antisymmetric (two pages can share a link in both directions). Not transitive (shared links do not chain).

d) There is a page $p$ with $a \in L(p)$ and $b \in L(p)$: symmetric. Not reflexive (a page that nothing links to fails with itself). Not antisymmetric. Not transitive ($a$ and $b$ can be linked together from one page, $b$ and $c$ from another, with no page linking $a$ and $c$).
