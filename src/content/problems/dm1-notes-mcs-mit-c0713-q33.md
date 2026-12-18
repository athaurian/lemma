---
id: "dm1-notes-mcs-mit-c0713-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 57
question_label: "Problem 15.57"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q33.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 728 / book p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.57.

To ensure password security, a company requires their employees to choose a password. A length 10 word containing each of the characters:

a, d, e, f, i, l, o, p, r, s,

is called a cword. A password can be a cword which does not contain any of the subwords "fails", "failed", or "drop."

For example, the following two words are passwords: adefiloprs, srpolifeda, but the following three cwords are not: adropeflis, failedrops, dropefails.

(a) How many cwords contain the subword "drop"?

(b) How many cwords contain both "drop" and "fails"?

(c) Use the Inclusion-Exclusion Principle to find a simple arithmetic formula involving factorials for the number of passwords.

## Hint

A cword is a permutation of the 10 distinct letters, so there are $10!$. Treat a forbidden subword as a single block, and use Inclusion-Exclusion over the three forbidden subwords.

## Solution

All ten letters are distinct, so there are $10!$ cwords.

(a) Glue "drop" into one block. Together with $a,e,f,i,l,s$ there are 7 objects, so $7! = \boxed{5040}$ cwords contain "drop".

(b) Glue "drop" and "fails" into two blocks. Together with the remaining letter $e$ there are 3 objects, so $3! = \boxed{6}$ cwords contain both.

(c) Let $A$, $B$, $C$ be the sets of cwords containing "fails", "failed", "drop" respectively. Block counts give $|A| = 6! = 720$ (block plus $d,e,o,p,r$), $|B| = 5! = 120$ (block plus $o,p,r,s$), $|C| = 7! = 5040$. For the intersections, $|A\cap B| = 0$, since "fails" and "failed" would each require the letters $f,a,i,l$ in the same word. The subwords "fails" and "drop" use disjoint letters, so $|A\cap C| = 3! = 6$ (two blocks plus $e$). The subwords "failed" and "drop" can overlap at the shared letter $d$: the block "failedrop" plus $s$ gives $|B\cap C| = 2! = 2$. Finally $|A\cap B\cap C| = 0$. Hence

$$|A\cup B\cup C| = 720 + 120 + 5040 - 0 - 6 - 2 + 0 = 5872.$$

The number of passwords is

$$\boxed{10! - 6! - 5! - 7! + 3! + 2!}.$$
