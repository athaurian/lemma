---
id: "dm1-notes-mcs-mit-c0264-q023"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 23
question_label: "7.23"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 282-284 / book pp. 274-276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A binary word is a finite sequence of 0's and 1's. In this problem, we'll simply call them "words." For example, $(1,1,0)$ and $(1)$ are words of length three and one, respectively. We usually omit the parentheses and commas in the descriptions of words, so the preceding binary words would just be written as 110 and 1.

The basic operation of placing one word immediately after another is called concatentation. For example, the concatentation of 110 and 1 is 1101, and the concatentation of 110 with itself is 110110.

We can extend this basic operation on words to an operation on sets of words. To emphasize the distinction between a word and a set of words, from now on we'll refer to a set of words as a language. Now if $R$ and $S$ are languages, then $R \cdot S$ is the language consisting of all the words you can get by concatenating a word from $R$ with a word from $S$. That is,
$$R \cdot S := \{rs \mid r \in R \text{ AND } s \in S\}.$$
For example,
$$\{0, 00\} \cdot \{00, 000\} = \{000, 0000, 00000\}.$$
Another example is $D \cdot D$, abbreviated as $D^2$, where $D := \{1, 0\}$.
$$D^2 = \{00, 01, 10, 11\}.$$
In other words, $D^2$ is the language consisting of all the length-two words. More generally, $D^n$ will be the language of length-$n$ words.

If $S$ is a language, the language you can get by concatenating any number of copies of words in $S$ is called $S^{*}$ -- pronounced "S star." (By convention, the empty word $\lambda$ always included in $S^{*}$.) For example, $\{0, 11\}^{*}$ is the language consisting of all the words you can make by stringing together 0's and 11's. This language could also be described as consisting of the words whose blocks of 1's are always of even length. Another example is $(D^2)^{*}$, which consists of all the even length words. Finally, the language $B$ of all binary words is just $D^{*}$.

The Concatenation-Definable (C-D) languages are defined recursively:

- Base case: Every finite language is a C-D.
- Constructor cases: If $L$ and $M$ are C-D's, then
$$L \cdot M, \quad L \cup M, \quad \overline{L}$$
are C-D's.

Note that the $*$-operation is not allowed. For this reason, the C-D languages are also called the "star-free languages," [36].

Lots of interesting languages turn out to be concatenation-definable, but some very simple languages are not. This problem ends with the conclusion that the language $\{00\}^{*}$ of even length words whose bits are all 0's is not a C-D language.

(a) Show that the set $B$ of all binary words is C-D. Hint: The empty set is finite.

Now a more interesting example of a C-D set is the language of all binary words that include three consecutive 1's:
$$B111B.$$
Notice that the proper expression here is "$B \cdot \{111\} \cdot B$." But it causes no confusion and helps readability to omit the dots in concatenations and the curly braces for sets with only one element.

(b) Show that the language consisting of the binary words that start with 0 and end with 1 is C-D.

(c) Show that $0^{*}$ is C-D.

(d) Show that if $R$ and $S$ are C-D, then so is $R \cap S$.

(e) Show that $\{01\}^{*}$ is C-D.

Let's say a language $S$ is 0-finite when it includes only a finite number of words whose bits are all 0's, that is, when $S \cap 0^{*}$ is a finite set of words. A langauge $S$ is 0-boring -- boring, for short -- when either $S$ or $\overline{S}$ is 0-finite.

(f) Explain why $\{00\}^{*}$ is not boring.

(g) Verify that if $R$ and $S$ are boring, then so is $R \cup S$.

(h) Verify that if $R$ and $S$ are boring, then so is $R \cdot S$.
Hint: By cases: whether $R$ and $S$ are both 0-finite, whether $R$ or $S$ contains no all-0 words at all (including the empty word $\lambda$), and whether neither of these cases hold.

(i) Conclude by structural induction that all C-D languages are boring.

So we have proved that the set $(00)^{*}$ of even length all-0 words is not a C-D language.

## Hint

Use the closure properties and the complement to express each language. For (c), $0^{*}$ is the complement of the words containing a 1. For (e), $\{01\}^{*}$ is the complement of the words that contain $00$ or $11$, start with 1, or end with 0. For (h), analyze $0^{*} \cap (RS)$ by cases as suggested.

## Solution

Throughout, $B$ is the language of all binary words; by (a) it is C-D, and singletons like $\{0\}$, $\{1\}$, $\{01\}$ are finite, hence C-D.

(a) $B = \overline{\varnothing}$, and $\varnothing$ is finite, hence C-D. So $B$ is C-D by the complement constructor.

(b) The language is $\{0\} \cdot B \cdot \{1\}$, a concatenation of C-D languages.

(c) $0^{*} = \overline{B1B}$, and $B1B = B \cdot \{1\} \cdot B$ is C-D.

(d) $R \cap S = \overline{\overline{R} \cup \overline{S}}$, and C-D languages are closed under union and complement.

(e) $\{01\}^{*} = \overline{B0B \cup B00B \cup B11B \cup 1B \cup B0}$. A word is not in $\{01\}^{*}$ exactly when it has a $00$ or $11$ somewhere, starts with 1, or ends with 0: a word avoiding $00$ and $11$ alternates, so if it starts with 0 it is $0101\cdots$; it lies in $\{01\}^{*}$ unless it ends with 0. Each of the five sets is C-D, so the complement is C-D.

(f) $\{00\}^{*} \cap 0^{*} = \{00\}^{*}$ is infinite, so $\{00\}^{*}$ is not 0-finite. Its complement contains every all-0 word of odd length, infinitely many, so the complement is not 0-finite either. Hence $\{00\}^{*}$ is not boring.

(g) Let $R, S$ be boring. If $R$ and $S$ are 0-finite, then $(R \cup S) \cap 0^{*}$ is finite. If $\overline{R}$ is 0-finite, then $\overline{R \cup S} = \overline{R} \cap \overline{S} \subseteq \overline{R}$ is 0-finite. If $\overline{S}$ is 0-finite, the same applies. So $R \cup S$ is boring.

(h) Let $R, S$ be boring. Cases:
- If $R \cap 0^{*}$ and $S \cap 0^{*}$ are finite, then $(RS) \cap 0^{*}$ is finite, because a concatenation of two all-0 words is an all-0 word.
- If $R$ contains no all-0 word (including $\lambda$), then no word of $RS$ is all 0's, so $(RS) \cap 0^{*} = \varnothing$. Same if $S$ contains no all-0 word.
- Otherwise, $R$ and $S$ each contain an all-0 word and neither is 0-finite, so by boringsness $\overline{R}$ and $\overline{S}$ are 0-finite. Pick an all-0 word $s \in S$. Every sufficiently long all-0 word $w$ can be written $w = r s$ with $r$ all 0's, and all but finitely many such $r$ lie in $R$ (they are outside the finite set $\overline{R} \cap 0^{*}$). Hence all but finitely many all-0 words lie in $RS$, that is, $\overline{RS} \cap 0^{*}$ is finite, so $RS$ is boring.

(i) Structural induction on the definition of C-D. Base: a finite language $L$ has $L \cap 0^{*}$ finite, so $L$ is boring. Constructors: if $L, M$ are boring, then $L \cdot M$ is boring by (h), $L \cup M$ is boring by (g), and $\overline{L}$ is boring because boringsness is symmetric in $L$ and $\overline{L}$. Hence every C-D language is boring. Since $\{00\}^{*}$ is not boring by (f), it is not C-D.
