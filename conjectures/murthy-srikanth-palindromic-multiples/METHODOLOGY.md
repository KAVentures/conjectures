# Methodology and contributions

The human requester directed a search for older open non-Graffiti conjectures and authorized archival. ChatGPT (GPT-6.2) developed the consecutive-coefficient identity, cyclic-group expansion argument and exponential counting bound in conversation, then checked the boundary cases and prepared this manuscript. Human authorship remains pending. Earlier sequence contributors, in particular Robert Israel's outer-digit construction and classical arithmetic, are credited in SOURCES.md.

The original Python verifier from the discovery conversation was recovered from the working container and rerun on 28 November 2026. All 23 required finite witnesses, 977 additional witnesses and 937 supplemental exponential parameter checks passed. The verifier is transcribed without algorithmic changes and the actual stdout is preserved in expected.txt. The finite witnesses are verified with exact residues and string checks; the remaining range follows from the symbolic proof. Some finite witnesses reproduce published OEIS data. No claim is made that they are new discoveries.

No formal proof assistant or independent human reviewer was used. The full conjecture-harness engine was not executed. Repository-wide CI has not yet been verified. Publication priority, current open status and the original conjecture-comment dates remain unconfirmed.
