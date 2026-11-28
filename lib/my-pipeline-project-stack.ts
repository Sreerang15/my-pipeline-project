import { Stack, StackProps, Aspects, IAspect } from "aws-cdk-lib";
import { Construct, IConstruct } from "constructs";
import {
  CodePipeline,
  CodePipelineSource,
  CodeBuildStep,
} from "aws-cdk-lib/pipelines";
import * as cdk from "aws-cdk-lib";
import { GitHubTrigger } from "aws-cdk-lib/aws-codepipeline-actions";
import * as logs from "aws-cdk-lib/aws-logs";
import { LambdaStage } from "./lambda-stage";
import { Project } from "aws-cdk-lib/aws-codebuild";
import { CodeBuildLogRetentionAspect } from "../aspect";
import {
  Table,
  TableProps,
  AttributeType,
  PointInTimeRecoverySpecification,
} from "aws-cdk-lib/aws-dynamodb";

//kkkk
export class MyPipelineProjectStacknew extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // Define the synth step

    const buildAction = new CodeBuildStep("SynthStep", {
      input: CodePipelineSource.gitHub(
        "Sreerang15/my-pipeline-project",
        "master",
        {
          authentication: cdk.SecretValue.plainText(
            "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",
          ),
          trigger: GitHubTrigger.NONE,
        },
      ),
      installCommands: ["node -v", "npm install"],
      commands: [
        "npm run build",
        "npx cdk synth",
        "node -v",
        "npx playwright install",
      ],
      logging: {
        cloudWatch: {
          logGroup: new logs.LogGroup(this, "BuildLogGroup", {
            logGroupName: "",
          }),
        },
      },
    });

    // Define the pipeline
    const pipeline = new CodePipeline(this, "Pipeline", {
      pipelineName: "MyNewPipeline8",
      synth: buildAction,
    });

    // Add application stage
    const lambdaStage = new LambdaStage(this, "LambdaDeployStage");
    pipeline.addStage(lambdaStage);

    let tableProps: TableProps = {
      partitionKey: { name: "id", type: AttributeType.STRING },
      tableName: "MyDynamoDBTable",
    };

    (tableProps.pointInTimeRecoverySpecification as PointInTimeRecoverySpecification) =
      tableProps.pointInTimeRecoverySpecification ?? {
        pointInTimeRecoveryEnabled: true,
      };

    const table = new Table(this, "MyTable", tableProps);

    // Apply log retention aspect
    Aspects.of(this).add(
      new CodeBuildLogRetentionAspect(logs.RetentionDays.FIVE_YEARS),
    );
  }
}
