const React = require("react");
const {
  Row,
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Column,
} = require("react-email");

function EmailHeader({ name }) {
  return React.createElement(
    Section,
    null,
    React.createElement(
      Text,
      { className: "title" },
      `Paragraphs 2026 - ${name}`,
    ),
    React.createElement(
      Text,
      { className: "title-prose" },
      "From my heart to yours",
    ),
  );
}

function TextContainer({ intro, paragraph, palette }) {
  return React.createElement(
    Section,
    {
      className: "text-container",
      style: {
        background: palette.gradient,
        backgroundColor: "#B49BC4",
      },
    },
    React.createElement(
      Section,
      { className: "intro-paragraph" },
      React.createElement(Text, { className: "intro-paragraph-text" }, intro),
    ),
    React.createElement(
      Section,
      { className: "main-paragraph" },
      React.createElement(
        Text,
        { className: "main-paragraph-text" },
        paragraph,
      ),
    ),
  );
}

function PersonalisedEnding({ signoff, name, palette }) {
  return React.createElement(
    Section,
    {
      className: "personalised-ending",
      style: {
        backgroundColor: palette.personalFill,
        borderColor: palette.personalStroke,
        borderWidth: "5px",
        borderStyle: "solid",
      },
    },
    React.createElement(
      Text,
      { className: "personalised-ending-text" },
      "🎆HAVE A WONDERFUL NEW YEAR - you will see this on New Years Eve 🥳",
    ),
    React.createElement(
      Row,
      null,
      React.createElement(
        Column,
        null,
        React.createElement(
          Text,
          { className: "personalised-ending-text" },
          signoff,
        ),
      ),
      React.createElement(
        Column,
        null,
        React.createElement(Text, { className: "name" }, name),
      ),
    ),
  );
}

function Footer() {
  return React.createElement(
    Section,
    { className: "footer" },
    React.createElement(
      Row,
      null,
      React.createElement(
        Column,
        null,
        React.createElement(
          Text,
          { className: "footer-text" },
          "Cozy Mail made with love ♡",
        ),
      ),
      React.createElement(
        Column,
        null,
        React.createElement(Text, { className: "footer-text" }, "BETA 2026"),
      ),
    ),
  );
}

function CozyMail({ recipient }) {
  return React.createElement(
    Html,
    null,
    React.createElement(Head, null),
    React.createElement(
      Body,
      null,
      React.createElement(
        Container,
        {
          className: "container",
          style: {
            width: "800px",
            maxWidth: "800px",
            margin: "0 auto",
            padding: "36px 16px",
          },
        },
        React.createElement(EmailHeader, { name: recipient.name }),
        React.createElement(TextContainer, {
          intro: recipient.intro,
          paragraph: recipient.paragraph,
          palette: recipient.palette,
        }),
        React.createElement(PersonalisedEnding, {
          signoff: recipient.signoff,
          name: "placeholder",
          palette: recipient.palette,
        }),
        React.createElement(
          Text,
          { className: "reply-text" },
          "Hit reply, I read every single one 💛",
        ),
        React.createElement(Footer, null),
      ),
    ),
  );
}

module.exports = CozyMail;

// const recipients = [
//   {
//     name: "D",
//     palette: {
//       gradient:
//         "linear-gradient(180deg, #CFC0D8D9, #B49BC4D9 48%, #755B7ED9 100%)",
//       personalFill: "#86668B",
//       personalStroke: "#4A2040E6",
//     },
//   },
//   {
//     name: "P",
//     palette: {
//       gradient:
//         "linear-gradient(180deg, #E8C7CDD9, #D4A0AAD9 48%, #84525DD9 100%)",
//       personalFill: "#D4A0AA",
//       personalStroke: "#84525DE6",
//     },
//   },
//   {
//     name: "N",
//     palette: {
//       gradient:
//         "linear-gradient(180deg, #C4DFDED9, #99C5C4D9 48%, #487473D9 100%)",
//       personalFill: "#99C5C4",
//       personalStroke: "#487473E6",
//     },
//   },
//   {
//     name: "A",
//     palette: {
//       gradient:
//         "linear-gradient(180deg, #CCD4B5D9, #A7B288D9 48%, #5B6542D9 100%)",
//       personalFill: "#A7B288",
//       personalStroke: "#5B6542E6",
//     },
//   },
// ];
