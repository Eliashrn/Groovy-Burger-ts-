import Button from "../../../../../../../reusable-ui/Button";
import SubmitMessage from "./SubmitMessage";

type SubmitButtonPros = {
  isSubmitted: boolean;
};

export default function SubmitButton({ isSubmitted }: SubmitButtonPros) {
  return (
    <>
      <Button
        className="submit-button"
        label={"Ajouter un nouveau produit au menu"}
        version="success"
      />
      {isSubmitted && <SubmitMessage />}
    </>
  );
}
