---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q58"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 58
question_label: "9.6 #58"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

58. Show that the set of strings of lowercase English letters with lexicographic order is neither well-founded nor dense.

## Hint

For well-foundedness, prepend letters to build an infinite descending chain. For density, look for two strings with nothing between them, such as a string and the same string with its smallest letter appended.

## Solution

Let $A^{*}$ be the set of finite strings over the alphabet of lowercase letters, ordered lexicographically with the prefix rule.

Not well-founded: the sequence

$$b \succ ab \succ aab \succ aaab \succ \cdots$$

is infinite and strictly descending, since at the first differing position an $a$ precedes the earlier letter ($b$ for the first step, then $a$ against $a$ is equal and the shorter string is a prefix of the longer, so $aab \prec ab$).

Not dense: take $x = a$ and $y = aa$. Any string $z$ with $x \prec z \prec y$ would have to start with $a$ (to be above $x$) and be below $aa$. If $z = a$, it is not strictly above $x$. If $z$ is longer than $a$ and starts with $a$, its second letter is at least $a$, so either $z$ starts with $aa$ and $y$ is a prefix of $z$, giving $z \succeq y$, or the second letter exceeds $a$, giving $z \succ y$. Hence no $z$ lies strictly between $x$ and $y$.
