export const buildRecommendations = (
    rules
) => {

    return rules.map(rule=>({

        traditionalPerspective:
            rule.traditionalInsight,

        modernPerspective:
            rule.modernInterpretation,

        suggestions:
            rule.suggestions

    }));

};