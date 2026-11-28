"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeBuildLogRetentionAspect = void 0;
const logs = require("aws-cdk-lib/aws-logs");
const aws_codebuild_1 = require("aws-cdk-lib/aws-codebuild");
class CodeBuildLogRetentionAspect {
    constructor(retention) {
        this.retention = retention;
    }
    visit(node) {
        if (node instanceof aws_codebuild_1.Project) {
            new logs.LogRetention(node, `LogRetention-${node.node.addr}`, {
                logGroupName: `/aws/codebuild/${node.projectName}`,
                retention: this.retention,
            });
        }
    }
}
exports.CodeBuildLogRetentionAspect = CodeBuildLogRetentionAspect;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXNwZWN0LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiYXNwZWN0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUVBLDZDQUE2QztBQUM3Qyw2REFBb0Q7QUFFcEQsTUFBYSwyQkFBMkI7SUFHdEMsWUFBWSxTQUE2QjtRQUN2QyxJQUFJLENBQUMsU0FBUyxHQUFHLFNBQVMsQ0FBQztJQUM3QixDQUFDO0lBRUQsS0FBSyxDQUFDLElBQWdCO1FBQ3BCLElBQUksSUFBSSxZQUFZLHVCQUFPLEVBQUUsQ0FBQztZQUM1QixJQUFJLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxFQUFFLGdCQUFnQixJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxFQUFFO2dCQUM1RCxZQUFZLEVBQUUsa0JBQWtCLElBQUksQ0FBQyxXQUFXLEVBQUU7Z0JBQ2xELFNBQVMsRUFBRSxJQUFJLENBQUMsU0FBUzthQUMxQixDQUFDLENBQUM7UUFDTCxDQUFDO0lBQ0gsQ0FBQztDQUNGO0FBZkQsa0VBZUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTdGFjaywgU3RhY2tQcm9wcywgQXNwZWN0cywgSUFzcGVjdCB9IGZyb20gXCJhd3MtY2RrLWxpYlwiO1xyXG5pbXBvcnQgeyBDb25zdHJ1Y3QsIElDb25zdHJ1Y3QgfSBmcm9tIFwiY29uc3RydWN0c1wiO1xyXG5pbXBvcnQgKiBhcyBsb2dzIGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtbG9nc1wiO1xyXG5pbXBvcnQgeyBQcm9qZWN0IH0gZnJvbSBcImF3cy1jZGstbGliL2F3cy1jb2RlYnVpbGRcIjtcclxuXHJcbmV4cG9ydCBjbGFzcyBDb2RlQnVpbGRMb2dSZXRlbnRpb25Bc3BlY3QgaW1wbGVtZW50cyBJQXNwZWN0IHtcclxuICBwcml2YXRlIHJlYWRvbmx5IHJldGVudGlvbjogbG9ncy5SZXRlbnRpb25EYXlzO1xyXG5cclxuICBjb25zdHJ1Y3RvcihyZXRlbnRpb246IGxvZ3MuUmV0ZW50aW9uRGF5cykge1xyXG4gICAgdGhpcy5yZXRlbnRpb24gPSByZXRlbnRpb247XHJcbiAgfVxyXG5cclxuICB2aXNpdChub2RlOiBJQ29uc3RydWN0KTogdm9pZCB7XHJcbiAgICBpZiAobm9kZSBpbnN0YW5jZW9mIFByb2plY3QpIHtcclxuICAgICAgbmV3IGxvZ3MuTG9nUmV0ZW50aW9uKG5vZGUsIGBMb2dSZXRlbnRpb24tJHtub2RlLm5vZGUuYWRkcn1gLCB7XHJcbiAgICAgICAgbG9nR3JvdXBOYW1lOiBgL2F3cy9jb2RlYnVpbGQvJHtub2RlLnByb2plY3ROYW1lfWAsXHJcbiAgICAgICAgcmV0ZW50aW9uOiB0aGlzLnJldGVudGlvbixcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcbiJdfQ==