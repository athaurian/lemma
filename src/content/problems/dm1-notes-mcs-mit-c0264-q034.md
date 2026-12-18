---
id: "dm1-notes-mcs-mit-c0264-q034"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 34
question_label: "7.34"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 294 / book p. 286)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "The part (c) set display prints only four opening braces, a comma and four closing braces in the source PDF, the inner elements are missing so the piles cannot be determined."
---

## Problem

(a) List the set $\mathrm{Fmv}\langle 4\rangle$ of possible Nim games that can result from the making the first move in the Nim game $\mathrm{Nim}\langle 4\rangle$ with one size-four pile.

(b) What is the representation of $\mathrm{Nim}\langle 4\rangle$ as a pure set "built out of nothing?"

(c) What piles of stones are there is the Nim game whose set representation is
$${{{{,}}}}\quad[{\small\text{ILLEGIBLE: md\_01/refs/mcs\_mit.pdf, page 286} - \text{the source prints only four opening braces, a comma and four closing braces, the inner elements are missing from the PDF}}]$$

## Hint

In the pure-set encoding of Section 7.5 a game is the set of its possible moves, and $\mathrm{Nim}\langle k\rangle$ is the von Neumann numeral $k$, built from $\varnothing$ by $k = \{0, 1, \dots, k-1\}$.

## Solution

(a) The first move on a single pile of 4 stones may leave a pile of $0$, $1$, $2$ or $3$ stones, so
$$\mathrm{Fmv}\langle 4\rangle = \{\mathrm{Nim}\langle 0\rangle, \mathrm{Nim}\langle 1\rangle, \mathrm{Nim}\langle 2\rangle, \mathrm{Nim}\langle 3\rangle\} = \boxed{\{\varnothing, \{\varnothing\}, \{\varnothing, \{\varnothing\}\}, \{\varnothing, \{\varnothing\}, \{\varnothing, \{\varnothing\}\}\}\}}.$$

(b) $\mathrm{Nim}\langle 4\rangle$ is the set of its four possible first moves,
$$\mathrm{Nim}\langle 4\rangle = \boxed{\{\varnothing, \{\varnothing\}, \{\varnothing, \{\varnothing\}\}, \{\varnothing, \{\varnothing\}, \{\varnothing, \{\varnothing\}\}\}\}},$$
which is exactly the von Neumann numeral $4$: four nested applications of the operation $S(x) = x \cup \{x\}$ starting from $\varnothing$.

(c) In the pure-set encoding a game is the set of its possible moves, so a set display is decoded by listing its elements. Each element is a game reachable in one move, and for a single pile $\mathrm{Nim}\langle k\rangle = k = \{0, 1, \dots, k-1\}$. The display printed in the source is incomplete, since it contains only four opening braces, a comma and four closing braces with the inner elements missing from the PDF (see the ILLEGIBLE marker), so the piles of stones cannot be determined from this source. For comparison, a complete display $\{\{\},\{\{\}\}\}$ is the numeral $2 = \{0, 1\}$, which is $\mathrm{Nim}\langle 2\rangle$, a single pile of two stones.
