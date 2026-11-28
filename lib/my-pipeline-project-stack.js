"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyPipelineProjectStacknew = void 0;
const aws_cdk_lib_1 = require("aws-cdk-lib");
const pipelines_1 = require("aws-cdk-lib/pipelines");
const cdk = require("aws-cdk-lib");
const aws_codepipeline_actions_1 = require("aws-cdk-lib/aws-codepipeline-actions");
const logs = require("aws-cdk-lib/aws-logs");
const lambda_stage_1 = require("./lambda-stage");
const aspect_1 = require("../aspect");
const aws_dynamodb_1 = require("aws-cdk-lib/aws-dynamodb");
//kkkk
class MyPipelineProjectStacknew extends aws_cdk_lib_1.Stack {
    constructor(scope, id, props) {
        super(scope, id, props);
        // Define the synth step
        const buildAction = new pipelines_1.CodeBuildStep("SynthStep", {
            input: pipelines_1.CodePipelineSource.gitHub("Sreerang15/my-pipeline-project", "master", {
                authentication: cdk.SecretValue.secretsManager("github-token"),
                trigger: aws_codepipeline_actions_1.GitHubTrigger.NONE,
            }),
            installCommands: ["node -v", "npm install"],
            commands: [
                "npm run build",
                "npx cdk synth",
                "node -v",
                "npx playwright install",
            ],
        });
        // Define the pipeline
        const pipeline = new pipelines_1.CodePipeline(this, "Pipeline", {
            pipelineName: "MyNewPipeline8",
            synth: buildAction,
        });
        // Add application stage
        const lambdaStage = new lambda_stage_1.LambdaStage(this, "LambdaDeployStage");
        pipeline.addStage(lambdaStage);
        let tableProps = {
            partitionKey: { name: "id", type: aws_dynamodb_1.AttributeType.STRING },
            tableName: "MyDynamoDBTable",
        };
        tableProps.pointInTimeRecoverySpecification =
            tableProps.pointInTimeRecoverySpecification ?? {
                pointInTimeRecoveryEnabled: true,
            };
        const table = new aws_dynamodb_1.Table(this, "MyTable", tableProps);
        // Apply log retention aspect
        aws_cdk_lib_1.Aspects.of(this).add(new aspect_1.CodeBuildLogRetentionAspect(logs.RetentionDays.FIVE_YEARS));
    }
}
exports.MyPipelineProjectStacknew = MyPipelineProjectStacknew;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXktcGlwZWxpbmUtcHJvamVjdC1zdGFjay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm15LXBpcGVsaW5lLXByb2plY3Qtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsNkNBQWtFO0FBRWxFLHFEQUkrQjtBQUMvQixtQ0FBbUM7QUFDbkMsbUZBQXFFO0FBQ3JFLDZDQUE2QztBQUM3QyxpREFBNkM7QUFFN0Msc0NBQXdEO0FBQ3hELDJEQUtrQztBQUVsQyxNQUFNO0FBQ04sTUFBYSx5QkFBMEIsU0FBUSxtQkFBSztJQUNsRCxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQWtCO1FBQzFELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLHdCQUF3QjtRQUV4QixNQUFNLFdBQVcsR0FBRyxJQUFJLHlCQUFhLENBQUMsV0FBVyxFQUFFO1lBQ2pELEtBQUssRUFBRSw4QkFBa0IsQ0FBQyxNQUFNLENBQzlCLGdDQUFnQyxFQUNoQyxRQUFRLEVBQ1I7Z0JBQ0UsY0FBYyxFQUFFLEdBQUcsQ0FBQyxXQUFXLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQztnQkFDOUQsT0FBTyxFQUFFLHdDQUFhLENBQUMsSUFBSTthQUM1QixDQUNGO1lBQ0QsZUFBZSxFQUFFLENBQUMsU0FBUyxFQUFFLGFBQWEsQ0FBQztZQUMzQyxRQUFRLEVBQUU7Z0JBQ1IsZUFBZTtnQkFDZixlQUFlO2dCQUNmLFNBQVM7Z0JBQ1Qsd0JBQXdCO2FBQ3pCO1NBQ0YsQ0FBQyxDQUFDO1FBRUgsc0JBQXNCO1FBQ3RCLE1BQU0sUUFBUSxHQUFHLElBQUksd0JBQVksQ0FBQyxJQUFJLEVBQUUsVUFBVSxFQUFFO1lBQ2xELFlBQVksRUFBRSxnQkFBZ0I7WUFDOUIsS0FBSyxFQUFFLFdBQVc7U0FDbkIsQ0FBQyxDQUFDO1FBRUgsd0JBQXdCO1FBQ3hCLE1BQU0sV0FBVyxHQUFHLElBQUksMEJBQVcsQ0FBQyxJQUFJLEVBQUUsbUJBQW1CLENBQUMsQ0FBQztRQUMvRCxRQUFRLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxDQUFDO1FBRS9CLElBQUksVUFBVSxHQUFlO1lBQzNCLFlBQVksRUFBRSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLDRCQUFhLENBQUMsTUFBTSxFQUFFO1lBQ3hELFNBQVMsRUFBRSxpQkFBaUI7U0FDN0IsQ0FBQztRQUVELFVBQVUsQ0FBQyxnQ0FBcUU7WUFDL0UsVUFBVSxDQUFDLGdDQUFnQyxJQUFJO2dCQUM3QywwQkFBMEIsRUFBRSxJQUFJO2FBQ2pDLENBQUM7UUFFSixNQUFNLEtBQUssR0FBRyxJQUFJLG9CQUFLLENBQUMsSUFBSSxFQUFFLFNBQVMsRUFBRSxVQUFVLENBQUMsQ0FBQztRQUVyRCw2QkFBNkI7UUFDN0IscUJBQU8sQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxDQUNsQixJQUFJLG9DQUEyQixDQUFDLElBQUksQ0FBQyxhQUFhLENBQUMsVUFBVSxDQUFDLENBQy9ELENBQUM7SUFDSixDQUFDO0NBQ0Y7QUFuREQsOERBbURDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgU3RhY2ssIFN0YWNrUHJvcHMsIEFzcGVjdHMsIElBc3BlY3QgfSBmcm9tIFwiYXdzLWNkay1saWJcIjtcclxuaW1wb3J0IHsgQ29uc3RydWN0LCBJQ29uc3RydWN0IH0gZnJvbSBcImNvbnN0cnVjdHNcIjtcclxuaW1wb3J0IHtcclxuICBDb2RlUGlwZWxpbmUsXHJcbiAgQ29kZVBpcGVsaW5lU291cmNlLFxyXG4gIENvZGVCdWlsZFN0ZXAsXHJcbn0gZnJvbSBcImF3cy1jZGstbGliL3BpcGVsaW5lc1wiO1xyXG5pbXBvcnQgKiBhcyBjZGsgZnJvbSBcImF3cy1jZGstbGliXCI7XHJcbmltcG9ydCB7IEdpdEh1YlRyaWdnZXIgfSBmcm9tIFwiYXdzLWNkay1saWIvYXdzLWNvZGVwaXBlbGluZS1hY3Rpb25zXCI7XHJcbmltcG9ydCAqIGFzIGxvZ3MgZnJvbSBcImF3cy1jZGstbGliL2F3cy1sb2dzXCI7XHJcbmltcG9ydCB7IExhbWJkYVN0YWdlIH0gZnJvbSBcIi4vbGFtYmRhLXN0YWdlXCI7XHJcbmltcG9ydCB7IFByb2plY3QgfSBmcm9tIFwiYXdzLWNkay1saWIvYXdzLWNvZGVidWlsZFwiO1xyXG5pbXBvcnQgeyBDb2RlQnVpbGRMb2dSZXRlbnRpb25Bc3BlY3QgfSBmcm9tIFwiLi4vYXNwZWN0XCI7XHJcbmltcG9ydCB7XHJcbiAgVGFibGUsXHJcbiAgVGFibGVQcm9wcyxcclxuICBBdHRyaWJ1dGVUeXBlLFxyXG4gIFBvaW50SW5UaW1lUmVjb3ZlcnlTcGVjaWZpY2F0aW9uLFxyXG59IGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtZHluYW1vZGJcIjtcclxuXHJcbi8va2tra1xyXG5leHBvcnQgY2xhc3MgTXlQaXBlbGluZVByb2plY3RTdGFja25ldyBleHRlbmRzIFN0YWNrIHtcclxuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wcz86IFN0YWNrUHJvcHMpIHtcclxuICAgIHN1cGVyKHNjb3BlLCBpZCwgcHJvcHMpO1xyXG5cclxuICAgIC8vIERlZmluZSB0aGUgc3ludGggc3RlcFxyXG5cclxuICAgIGNvbnN0IGJ1aWxkQWN0aW9uID0gbmV3IENvZGVCdWlsZFN0ZXAoXCJTeW50aFN0ZXBcIiwge1xyXG4gICAgICBpbnB1dDogQ29kZVBpcGVsaW5lU291cmNlLmdpdEh1YihcclxuICAgICAgICBcIlNyZWVyYW5nMTUvbXktcGlwZWxpbmUtcHJvamVjdFwiLFxyXG4gICAgICAgIFwibWFzdGVyXCIsXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgYXV0aGVudGljYXRpb246IGNkay5TZWNyZXRWYWx1ZS5zZWNyZXRzTWFuYWdlcihcImdpdGh1Yi10b2tlblwiKSxcclxuICAgICAgICAgIHRyaWdnZXI6IEdpdEh1YlRyaWdnZXIuTk9ORSxcclxuICAgICAgICB9LFxyXG4gICAgICApLFxyXG4gICAgICBpbnN0YWxsQ29tbWFuZHM6IFtcIm5vZGUgLXZcIiwgXCJucG0gaW5zdGFsbFwiXSxcclxuICAgICAgY29tbWFuZHM6IFtcclxuICAgICAgICBcIm5wbSBydW4gYnVpbGRcIixcclxuICAgICAgICBcIm5weCBjZGsgc3ludGhcIixcclxuICAgICAgICBcIm5vZGUgLXZcIixcclxuICAgICAgICBcIm5weCBwbGF5d3JpZ2h0IGluc3RhbGxcIixcclxuICAgICAgXSxcclxuICAgIH0pO1xyXG5cclxuICAgIC8vIERlZmluZSB0aGUgcGlwZWxpbmVcclxuICAgIGNvbnN0IHBpcGVsaW5lID0gbmV3IENvZGVQaXBlbGluZSh0aGlzLCBcIlBpcGVsaW5lXCIsIHtcclxuICAgICAgcGlwZWxpbmVOYW1lOiBcIk15TmV3UGlwZWxpbmU4XCIsXHJcbiAgICAgIHN5bnRoOiBidWlsZEFjdGlvbixcclxuICAgIH0pO1xyXG5cclxuICAgIC8vIEFkZCBhcHBsaWNhdGlvbiBzdGFnZVxyXG4gICAgY29uc3QgbGFtYmRhU3RhZ2UgPSBuZXcgTGFtYmRhU3RhZ2UodGhpcywgXCJMYW1iZGFEZXBsb3lTdGFnZVwiKTtcclxuICAgIHBpcGVsaW5lLmFkZFN0YWdlKGxhbWJkYVN0YWdlKTtcclxuXHJcbiAgICBsZXQgdGFibGVQcm9wczogVGFibGVQcm9wcyA9IHtcclxuICAgICAgcGFydGl0aW9uS2V5OiB7IG5hbWU6IFwiaWRcIiwgdHlwZTogQXR0cmlidXRlVHlwZS5TVFJJTkcgfSxcclxuICAgICAgdGFibGVOYW1lOiBcIk15RHluYW1vREJUYWJsZVwiLFxyXG4gICAgfTtcclxuXHJcbiAgICAodGFibGVQcm9wcy5wb2ludEluVGltZVJlY292ZXJ5U3BlY2lmaWNhdGlvbiBhcyBQb2ludEluVGltZVJlY292ZXJ5U3BlY2lmaWNhdGlvbikgPVxyXG4gICAgICB0YWJsZVByb3BzLnBvaW50SW5UaW1lUmVjb3ZlcnlTcGVjaWZpY2F0aW9uID8/IHtcclxuICAgICAgICBwb2ludEluVGltZVJlY292ZXJ5RW5hYmxlZDogdHJ1ZSxcclxuICAgICAgfTtcclxuXHJcbiAgICBjb25zdCB0YWJsZSA9IG5ldyBUYWJsZSh0aGlzLCBcIk15VGFibGVcIiwgdGFibGVQcm9wcyk7XHJcblxyXG4gICAgLy8gQXBwbHkgbG9nIHJldGVudGlvbiBhc3BlY3RcclxuICAgIEFzcGVjdHMub2YodGhpcykuYWRkKFxyXG4gICAgICBuZXcgQ29kZUJ1aWxkTG9nUmV0ZW50aW9uQXNwZWN0KGxvZ3MuUmV0ZW50aW9uRGF5cy5GSVZFX1lFQVJTKSxcclxuICAgICk7XHJcbiAgfVxyXG59XHJcbiJdfQ==